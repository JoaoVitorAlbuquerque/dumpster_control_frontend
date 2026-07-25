import { useQuery } from "@tanstack/react-query";
import { serviceOrdersService } from "../services/serviceOrdersService";

export function useServiceOrder(id: string | undefined) {
  const { data, isFetching } = useQuery({
    queryKey: ["service-orders", id],
    queryFn: () => serviceOrdersService.getById(id!),
    enabled: !!id,
    staleTime: Infinity,
  });

  return {
    serviceOrder: data,
    isLoading: isFetching,
  };
}
