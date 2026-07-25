import { useQuery } from "@tanstack/react-query";
import { serviceOrdersService } from "../services/serviceOrdersService";
import type { ServiceOrderFilters } from "../services/serviceOrdersService/getAll";

export function useServiceOrders(
  filters: ServiceOrderFilters,
  page: number,
  limit: number,
) {
  const { data, isFetching } = useQuery({
    queryKey: ["service-orders", filters, page, limit],
    queryFn: () => serviceOrdersService.getAll({ ...filters, page, limit }),
    enabled: !!filters.serviceId,
    staleTime: Infinity,
  });

  return {
    serviceOrders: data?.data ?? [],
    totalCount: data?.totalCount,
    isLoading: isFetching,
  };
}
