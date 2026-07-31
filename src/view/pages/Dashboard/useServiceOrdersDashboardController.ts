import { useMemo, useState } from "react";
import { subDays } from "date-fns";
import { useServiceOrdersAnalytics } from "../../../app/hooks/useServiceOrdersAnalytics";
import { useServices } from "../../../app/hooks/useServices";
import { useAssetCategories } from "../../../app/hooks/useAssetCategories";
import { useAccountOptions } from "../../../app/hooks/useAccountOptions";
import { fillTimeSeriesGaps } from "../../../app/utils/fillTimeSeriesGaps";
import { ACTIVITY_LABELS } from "../../../app/config/activityOptions";
import { ASSET_KIND_LABELS } from "../../../app/config/assetOptions";
import { WORKFLOW_STATE_CATEGORY_LABELS } from "../../../app/config/workflowOptions";
import type { ServiceOrderAnalyticsParams } from "../../../app/services/serviceOrdersService/getAnalytics";

const PRIORITY_LABELS: Record<string, string> = {
  LOW: "Baixa",
  HIGH: "Alta",
};

const ORIGIN_LABELS: Record<string, string> = {
  CITIZEN: "Portal do cidadão",
  STAFF: "Interna",
};

const DEFAULT_PERIOD = "30";

export function useServiceOrdersDashboardController() {
  const [period, setPeriod] = useState(DEFAULT_PERIOD);
  const [filters, setFilters] = useState<ServiceOrderAnalyticsParams>({
    bucket: "day",
  });

  const { services } = useServices();
  const { categories } = useAssetCategories();
  const { accounts } = useAccountOptions("SERVICE_ORDER_ASSIGNEE");

  const startDate = useMemo(() => {
    if (period === "all") return undefined;

    return subDays(new Date(), Number(period)).toISOString();
  }, [period]);

  const params = useMemo(
    () => ({ ...filters, startDate }),
    [filters, startDate],
  );

  const { analytics, isLoading, isRefreshing, isError } =
    useServiceOrdersAnalytics(params);

  function handleFilterChange(
    key: keyof ServiceOrderAnalyticsParams,
    value: string,
  ) {
    setFilters((previous) => ({ ...previous, [key]: value || undefined }));
  }

  function handleClearFilters() {
    setFilters({ bucket: filters.bucket });
    setPeriod(DEFAULT_PERIOD);
  }

  function handleRemoveChip(key: string) {
    setFilters((previous) => ({ ...previous, [key]: undefined }));
  }

  const serviceOptions = services.map((service) => ({
    value: service.id,
    label: service.name,
  }));

  const assetCategoryOptions = categories.map((category) => ({
    value: category.id,
    label: `${category.name} (${ASSET_KIND_LABELS[category.kind]})`,
  }));

  const assigneeOptions = accounts.map((account) => ({
    value: account.id,
    label: account.name,
  }));

  /** Rótulos dos filtros ativos, para os chips. */
  const activeChips = useMemo(() => {
    const labelFor: Record<string, (value: string) => string | undefined> = {
      serviceId: (value) =>
        serviceOptions.find((option) => option.value === value)?.label,
      assetCategoryId: (value) =>
        assetCategoryOptions.find((option) => option.value === value)?.label,
      assignedToId: (value) =>
        assigneeOptions.find((option) => option.value === value)?.label,
      stateCategory: (value) =>
        WORKFLOW_STATE_CATEGORY_LABELS[
          value as keyof typeof WORKFLOW_STATE_CATEGORY_LABELS
        ],
      priority: (value) => PRIORITY_LABELS[value],
      activity: (value) =>
        ACTIVITY_LABELS[value as keyof typeof ACTIVITY_LABELS],
      origin: (value) => ORIGIN_LABELS[value],
    };

    return Object.entries(labelFor)
      .map(([key, resolve]) => {
        const value = filters[key as keyof ServiceOrderAnalyticsParams];
        if (!value) return null;

        const label = resolve(String(value));

        return label ? { key, label } : null;
      })
      .filter((chip): chip is { key: string; label: string } => chip !== null);
  }, [filters, serviceOptions, assetCategoryOptions, assigneeOptions]);

  // A API omite buckets sem movimento; a linha precisa da série contínua.
  const timeSeries = useMemo(
    () =>
      analytics
        ? fillTimeSeriesGaps(analytics.timeSeries, analytics.filters.bucket)
        : [],
    [analytics],
  );

  const serviceRanking = (analytics?.byService ?? []).map((item) => ({
    id: item.serviceId,
    label: item.service ?? "Sem nome",
    count: item.count,
  }));

  const assetCategoryRanking = (analytics?.byAssetCategory ?? []).map(
    (item) => ({
      id: item.assetCategoryId ?? "none",
      label: item.assetCategory ?? "Sem categoria de ativo",
      count: item.count,
    }),
  );

  const assigneeRanking = (analytics?.byAssignee ?? []).map((item) => ({
    id: item.assignedToId ?? "unassigned",
    label: item.name ?? "Não atribuídas",
    count: item.count,
  }));

  // O bucket `null` são OS de serviços que não são de caçamba.
  const activityRanking = (analytics?.byActivity ?? [])
    .filter((item) => item.activity !== null)
    .map((item) => ({
      id: item.activity!,
      label: ACTIVITY_LABELS[item.activity!],
      count: item.count,
    }));

  return {
    analytics,
    isLoading,
    isRefreshing,
    isError,
    period,
    setPeriod,
    filters,
    handleFilterChange,
    handleClearFilters,
    handleRemoveChip,
    serviceOptions,
    assetCategoryOptions,
    assigneeOptions,
    activeChips,
    timeSeries,
    serviceRanking,
    assetCategoryRanking,
    assigneeRanking,
    activityRanking,
  };
}
