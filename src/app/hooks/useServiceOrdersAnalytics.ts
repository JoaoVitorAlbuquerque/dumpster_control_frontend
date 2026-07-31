import { useQuery } from "@tanstack/react-query";
import { serviceOrdersService } from "../services/serviceOrdersService";
import type { ServiceOrderAnalyticsParams } from "../services/serviceOrdersService/getAnalytics";

export function useServiceOrdersAnalytics(
  params: ServiceOrderAnalyticsParams,
  enabled = true,
) {
  const { data, isFetching, isError } = useQuery({
    queryKey: ["service-orders", "analytics", params],
    queryFn: () => serviceOrdersService.getAnalytics(params),
    enabled,
    staleTime: Infinity,
  });

  return {
    analytics: data,
    // Trocar de filtro não deve piscar a tela inteira para o spinner.
    isLoading: isFetching && !data,
    isRefreshing: isFetching && !!data,
    isError,
  };
}
