import { useQuery } from "@tanstack/react-query";
import { servicesService } from "../services/servicesService";

export function useService(id: string | undefined) {
  const { data, isFetching } = useQuery({
    queryKey: ["services", id],
    queryFn: () => servicesService.getById(id!),
    enabled: !!id,
    staleTime: Infinity,
  });

  return {
    service: data,
    isLoading: isFetching,
  };
}
