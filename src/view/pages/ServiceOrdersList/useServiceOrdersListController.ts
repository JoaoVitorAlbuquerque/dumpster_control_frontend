import { useState } from "react";
import toast from "react-hot-toast";
import { useQueryClient } from "@tanstack/react-query";
import { useNavigate, useOutletContext, useSearchParams } from "react-router-dom";
import { format, isSameDay, isValid, parse } from "date-fns";
import { useService } from "../../../app/hooks/useService";
import { useWorkflow } from "../../../app/hooks/useWorkflow";
import { useServiceOrders } from "../../../app/hooks/useServiceOrders";
import type { ServiceOrder } from "../../../app/entities/ServiceOrder";
import { reportsService } from "../../../app/services/reportsService";
import { serviceOrdersService } from "../../../app/services/serviceOrdersService";
import { downloadBlob } from "../../../app/utils/downloadBlob";
import { getApiErrorMessage } from "../../../app/utils/getApiErrorMessage";
import { getBlobErrorMessage } from "../../../app/utils/getBlobErrorMessage";
import type { ServiceOrdersWorkspaceContext } from "../ServiceOrdersWorkspace/useServiceOrdersWorkspaceController";

const PER_PAGE = 10;

/** A API aceita data sem hora e a interpreta no horário de Brasília. */
const DATE_PARAM_FORMAT = "yyyy-MM-dd";

export interface ServiceOrdersListFilters {
  startDate?: Date;
  endDate?: Date;
  stateId?: string;
  onlyUnassigned?: boolean;
}

function parseDateParam(value: string | null) {
  if (!value) return undefined;

  const date = parse(value, DATE_PARAM_FORMAT, new Date());

  return isValid(date) ? date : undefined;
}

function getFiltersFromSearchParams(
  searchParams: URLSearchParams,
): ServiceOrdersListFilters {
  return {
    startDate: parseDateParam(searchParams.get("startDate")),
    endDate: parseDateParam(searchParams.get("endDate")),
    stateId: searchParams.get("stateId") ?? undefined,
    onlyUnassigned: searchParams.get("onlyUnassigned") === "true",
  };
}

const FILTER_PARAM_KEYS = ["startDate", "endDate", "stateId", "onlyUnassigned"];

export function useServiceOrdersListController() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { serviceId, assignedToId } =
    useOutletContext<ServiceOrdersWorkspaceContext>();
  const [searchParams, setSearchParams] = useSearchParams();

  const [isFiltersModalOpen, setIsFiltersModalOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [selectedForPdf, setSelectedForPdf] = useState<Set<string>>(new Set());
  const [isLoadingDownloadPdf, setIsLoadingDownloadPdf] = useState(false);
  const [isGeneratingAsyncReport, setIsGeneratingAsyncReport] = useState(false);

  const filters = getFiltersFromSearchParams(searchParams);

  // "Sem operador" é um filtro explícito da lista, então vence o operador do layout.
  const effectiveAssignedToId = filters.onlyUnassigned
    ? "null"
    : assignedToId || undefined;

  const apiFilters = {
    serviceId,
    stateId: filters.stateId,
    assignedToId: effectiveAssignedToId,
    startDate: filters.startDate
      ? format(filters.startDate, DATE_PARAM_FORMAT)
      : undefined,
    endDate: filters.endDate
      ? format(filters.endDate, DATE_PARAM_FORMAT)
      : undefined,
  };

  // Mudou qualquer filtro (da lista ou o operador do layout, inclusive pelo botão
  // voltar do navegador)? Volta para a página 1 e descarta a seleção, que deixaria de
  // corresponder ao que está na tela. Ajuste durante o render, sem useEffect.
  const filterKey = JSON.stringify(apiFilters);
  const [previousFilterKey, setPreviousFilterKey] = useState(filterKey);

  if (previousFilterKey !== filterKey) {
    setPreviousFilterKey(filterKey);
    setPage(1);
    setSelectedForPdf(new Set());
  }

  const { service } = useService(serviceId);
  const { workflow } = useWorkflow(service?.workflowId);
  const {
    serviceOrders: orders,
    totalCount: rawTotalCount,
    isLoading,
  } = useServiceOrders(apiFilters, page, PER_PAGE);

  const totalCount = rawTotalCount ?? 0;
  const totalPages = Math.max(1, Math.ceil(totalCount / PER_PAGE));
  const from = totalCount === 0 ? 0 : (page - 1) * PER_PAGE + 1;
  const to = Math.min(page * PER_PAGE, totalCount);

  const today = new Date();
  const isTodayFilterActive =
    !!filters.startDate &&
    !!filters.endDate &&
    isSameDay(filters.startDate, today) &&
    isSameDay(filters.endDate, today);

  const hasActiveFilters =
    !!filters.startDate ||
    !!filters.endDate ||
    !!filters.stateId ||
    !!filters.onlyUnassigned;

  const stateOptions = [...(workflow?.states ?? [])]
    .sort((a, b) => a.order - b.order)
    .map((state) => ({ value: state.id, label: state.name }));

  function toggleSelectForPdf(id: string) {
    setSelectedForPdf((previous) => {
      const next = new Set(previous);

      if (next.has(id)) next.delete(id);
      else next.add(id);

      return next;
    });
  }

  function toggleSelectAllOnPage(pageOrders: ServiceOrder[]) {
    setSelectedForPdf((previous) => {
      const next = new Set(previous);
      const allSelected = pageOrders.every((order) => next.has(order.id));

      pageOrders.forEach((order) => {
        if (allSelected) next.delete(order.id);
        else next.add(order.id);
      });

      return next;
    });
  }

  function clearPdfSelection() {
    setSelectedForPdf(new Set());
  }

  // Troca só as chaves de filtro: o resto da query string é do layout.
  function replaceFilters(next: ServiceOrdersListFilters) {
    setSearchParams(
      (previous) => {
        const params = new URLSearchParams(previous);

        FILTER_PARAM_KEYS.forEach((key) => params.delete(key));

        if (next.startDate) {
          params.set("startDate", format(next.startDate, DATE_PARAM_FORMAT));
        }
        if (next.endDate) {
          params.set("endDate", format(next.endDate, DATE_PARAM_FORMAT));
        }
        if (next.stateId) params.set("stateId", next.stateId);

        if (next.onlyUnassigned) {
          params.set("onlyUnassigned", "true");
          // Os dois filtros se excluem; deixar o operador do layout selecionado
          // mostraria um filtro que não está valendo.
          params.delete("assignedToId");
        }

        return params;
      },
      { replace: true },
    );
  }

  function handleApplyFilters(next: ServiceOrdersListFilters) {
    replaceFilters(next);
    setIsFiltersModalOpen(false);
  }

  function handleResetFilters() {
    replaceFilters({});
  }

  // Pedidos do dia — o mesmo botão liga e desliga, como em /reports.
  function handleTodayFilter() {
    if (isTodayFilterActive) {
      replaceFilters({});
      return;
    }

    replaceFilters({ startDate: today, endDate: today });
  }

  function handleOpenFiltersModal() {
    setIsFiltersModalOpen(true);
  }

  function handleCloseFiltersModal() {
    setIsFiltersModalOpen(false);
  }

  function goToFirstPage() {
    setPage(1);
  }

  function goToPreviousPage() {
    setPage(Math.max(1, page - 1));
  }

  function goToNextPage() {
    setPage(Math.min(totalPages, page + 1));
  }

  function goToLastPage() {
    setPage(totalPages);
  }

  function handleView(order: ServiceOrder) {
    navigate(`/service-orders/detail/${order.id}`);
  }

  // PDF das OS abertas hoje, respeitando a seleção e os filtros da tela.
  async function downloadTodayPdf() {
    try {
      setIsLoadingDownloadPdf(true);

      const blob = await serviceOrdersService.exportTodayPdf({
        ids: selectedForPdf.size > 0 ? [...selectedForPdf] : undefined,
        serviceId,
        stateId: filters.stateId,
        assignedToId: effectiveAssignedToId,
      });

      downloadBlob(blob, `Pedidos_do_dia_${Date.now()}.pdf`);
      toast.success("Download do PDF concluído.");
    } catch (error) {
      toast.error(await getBlobErrorMessage(error, "Erro ao baixar PDF"));
    } finally {
      setIsLoadingDownloadPdf(false);
    }
  }

  // PDF das linhas selecionadas (qualquer filtro).
  async function downloadSelectedPdf() {
    if (selectedForPdf.size === 0) return;

    try {
      setIsLoadingDownloadPdf(true);

      const blob = await serviceOrdersService.exportSelectedPdf([
        ...selectedForPdf,
      ]);

      downloadBlob(blob, `Selecionados_${Date.now()}.pdf`);
      toast.success("Download do PDF concluído.");
    } catch (error) {
      toast.error(await getBlobErrorMessage(error, "Erro ao baixar PDF"));
    } finally {
      setIsLoadingDownloadPdf(false);
    }
  }

  // Mesmo PDF via fila assíncrona (acompanhado em /report-jobs) — útil para
  // seleções grandes, sem segurar a requisição.
  async function generateAsyncReport() {
    if (selectedForPdf.size === 0) return;

    try {
      setIsGeneratingAsyncReport(true);

      await reportsService.create({
        type: "SERVICE_ORDERS_PDF",
        filters: { ids: [...selectedForPdf] },
      });

      // A tela de Relatórios lê da API; basta marcar a listagem como obsoleta.
      queryClient.invalidateQueries({ queryKey: ["reports"] });
      toast.success(
        "Relatório sendo gerado! Acompanhe o status em Relatórios.",
      );
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Erro ao gerar o relatório."));
    } finally {
      setIsGeneratingAsyncReport(false);
    }
  }

  return {
    orders,
    isLoading,
    filters,
    hasActiveFilters,
    stateOptions,
    isFiltersModalOpen,
    isTodayFilterActive,
    totalCount,
    totalPages,
    from,
    to,
    page,
    perPage: PER_PAGE,
    goToFirstPage,
    goToPreviousPage,
    goToNextPage,
    goToLastPage,
    handleApplyFilters,
    handleResetFilters,
    handleTodayFilter,
    handleOpenFiltersModal,
    handleCloseFiltersModal,
    handleView,
    selectedForPdf,
    toggleSelectForPdf,
    toggleSelectAllOnPage,
    clearPdfSelection,
    downloadTodayPdf,
    downloadSelectedPdf,
    generateAsyncReport,
    isGeneratingAsyncReport,
    isLoadingDownloadPdf,
  };
}
