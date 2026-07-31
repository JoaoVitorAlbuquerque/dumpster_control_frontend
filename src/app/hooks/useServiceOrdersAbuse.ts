import { useQuery } from "@tanstack/react-query";
import { serviceOrdersService } from "../services/serviceOrdersService";
import type { ServiceOrderAbuseParams } from "../services/serviceOrdersService/getAbuseReport";

export function useServiceOrdersAbuse(params: ServiceOrderAbuseParams) {
  const { data, isFetching, isError } = useQuery({
    queryKey: ["service-orders", "abuse", params],
    queryFn: () => serviceOrdersService.getAbuseReport(params),
    staleTime: Infinity,
  });

  return {
    report: data,
    // Mexer nos limites não deve piscar a tela inteira para o spinner.
    isLoading: isFetching && !data,
    isRefreshing: isFetching && !!data,
    isError,
  };
}
