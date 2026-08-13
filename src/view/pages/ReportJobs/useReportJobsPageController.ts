import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useReports } from "../../../app/hooks/useReports";
import { reportsService } from "../../../app/services/reportsService";
import { getApiErrorMessage } from "../../../app/utils/getApiErrorMessage";
import type { ReportJob } from "../../../app/entities/ReportJob";
import type { ReportFilters } from "../../../app/services/reportsService";

const LIMIT = 20;

export function useReportJobsPageController() {
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState<ReportFilters>({});
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [deleting, setDeleting] = useState<ReportJob | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const { reports, totalCount, isLoading } = useReports({
    ...filters,
    page,
    limit: LIMIT,
  });

  const queryClient = useQueryClient();

  const { mutateAsync: removeAsync, isPending: isDeleting } = useMutation({
    mutationFn: async (id: string) => reportsService.remove(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["reports"] }),
  });

  function handleOpenCreateModal() {
    setIsCreateModalOpen(true);
  }

  function handleCloseCreateModal() {
    setIsCreateModalOpen(false);
  }

  /**
   * A URL assinada é pedida no clique e usada na hora — guardá-la em estado só
   * garantiria que expirasse antes do próximo download.
   */
  async function handleDownload(report: ReportJob) {
    setDownloadingId(report.id);

    try {
      const { downloadUrl } = await reportsService.getDownloadUrl(report.id);

      window.location.href = downloadUrl;
    } catch (error) {
      // O 404 já explica se o relatório ainda está sendo gerado ou se falhou.
      toast.error(getApiErrorMessage(error, "Erro ao baixar o relatório."));
    } finally {
      setDownloadingId(null);
    }
  }

  async function handleConfirmDelete() {
    if (!deleting) return;

    try {
      await removeAsync(deleting.id);
      toast.success("Relatório excluído.");
      setDeleting(null);
    } catch (error) {
      // 409 quando o worker ainda está gerando: a API manda o texto certo.
      toast.error(getApiErrorMessage(error, "Erro ao excluir o relatório."));
    }
  }

  function handleFilterChange(key: keyof ReportFilters, value: string) {
    setPage(1);
    setFilters((previous) => ({ ...previous, [key]: value || undefined }));
  }

  return {
    reports,
    isLoading,
    page,
    setPage,
    totalPages: Math.max(1, Math.ceil(totalCount / LIMIT)),
    filters,
    handleFilterChange,
    isCreateModalOpen,
    handleOpenCreateModal,
    handleCloseCreateModal,
    downloadingId,
    handleDownload,
    deleting,
    setDeleting,
    isDeleting,
    handleConfirmDelete,
  };
}
