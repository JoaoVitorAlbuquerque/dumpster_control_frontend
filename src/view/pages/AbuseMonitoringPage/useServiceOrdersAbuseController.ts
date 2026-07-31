import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import { useServiceOrdersAbuse } from "../../../app/hooks/useServiceOrdersAbuse";
import { useServices } from "../../../app/hooks/useServices";
import { useAssetCategories } from "../../../app/hooks/useAssetCategories";
import { serviceOrdersService } from "../../../app/services/serviceOrdersService";
import { ASSET_KIND_LABELS } from "../../../app/config/assetOptions";
import { getApiErrorMessage } from "../../../app/utils/getApiErrorMessage";
import type { ServiceOrderAbuseParams } from "../../../app/services/serviceOrdersService/getAbuseReport";
import type { AbuseDimension } from "../../../app/entities/ServiceOrderAbuse";

/**
 * O que é "muito" muda com o tamanho do município e do período, então em vez de
 * expor seis números soltos, oferecemos três níveis. Os valores de `medium` são
 * os defaults da API.
 */
export const SENSITIVITY_LEVELS = {
  high: {
    label: "Alta",
    hint: "Pega mais casos",
    thresholds: {
      cpfThreshold: 4,
      addressThreshold: 3,
      contactThreshold: 3,
      emailThreshold: 3,
      burstThreshold: 2,
    },
  },
  medium: {
    label: "Média",
    hint: "Padrão",
    thresholds: {
      cpfThreshold: 6,
      addressThreshold: 4,
      contactThreshold: 4,
      emailThreshold: 4,
      burstThreshold: 3,
    },
  },
  low: {
    label: "Baixa",
    hint: "Só casos graves",
    thresholds: {
      cpfThreshold: 10,
      addressThreshold: 6,
      contactThreshold: 6,
      emailThreshold: 6,
      burstThreshold: 5,
    },
  },
} as const;

export type SensitivityLevel = keyof typeof SENSITIVITY_LEVELS;

export function useServiceOrdersAbuseController() {
  const [year, setYear] = useState(new Date().getFullYear());
  const [sensitivity, setSensitivity] = useState<SensitivityLevel>("medium");
  const [dimension, setDimension] = useState<AbuseDimension>("cpf");
  const [isExporting, setIsExporting] = useState(false);
  const [filters, setFilters] = useState<ServiceOrderAbuseParams>({
    includeCancelled: true,
  });

  const { services } = useServices();
  const { categories } = useAssetCategories();

  const params = useMemo(
    () => ({
      ...filters,
      year,
      ...SENSITIVITY_LEVELS[sensitivity].thresholds,
    }),
    [filters, year, sensitivity],
  );

  const { report, isLoading, isRefreshing, isError } =
    useServiceOrdersAbuse(params);

  function handleFilterChange(
    key: keyof ServiceOrderAbuseParams,
    value: string,
  ) {
    setFilters((previous) => ({ ...previous, [key]: value || undefined }));
  }

  function handleToggleCancelled(includeCancelled: boolean) {
    setFilters((previous) => ({ ...previous, includeCancelled }));
  }

  async function handleExport() {
    setIsExporting(true);

    try {
      const blob = await serviceOrdersService.exportAbuseReport(params);

      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `abuso-ordens-servico-${year}.xlsx`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);

      toast.success("Download do XLSX concluído.");
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Erro ao exportar o relatório."));
    } finally {
      setIsExporting(false);
    }
  }

  const serviceOptions = services.map((service) => ({
    value: service.id,
    label: service.name,
  }));

  const assetCategoryOptions = categories.map((category) => ({
    value: category.id,
    label: `${category.name} (${ASSET_KIND_LABELS[category.kind]})`,
  }));

  const RANKING_BY_DIMENSION = {
    cpf: report?.rankingCpf ?? [],
    address: report?.rankingAddress ?? [],
    contact: report?.rankingContact ?? [],
    email: report?.rankingEmail ?? [],
  };

  const THRESHOLD_BY_DIMENSION = {
    cpf: report?.thresholds.cpf ?? 0,
    address: report?.thresholds.address ?? 0,
    contact: report?.thresholds.contact ?? 0,
    email: report?.thresholds.email ?? 0,
  };

  return {
    report,
    isLoading,
    isRefreshing,
    isError,
    year,
    setYear,
    sensitivity,
    setSensitivity,
    dimension,
    setDimension,
    filters,
    handleFilterChange,
    handleToggleCancelled,
    handleExport,
    isExporting,
    serviceOptions,
    assetCategoryOptions,
    items: RANKING_BY_DIMENSION[dimension],
    threshold: THRESHOLD_BY_DIMENSION[dimension],
    counts: {
      cpf: report?.rankingCpf.length ?? 0,
      address: report?.rankingAddress.length ?? 0,
      contact: report?.rankingContact.length ?? 0,
      email: report?.rankingEmail.length ?? 0,
    },
  };
}
