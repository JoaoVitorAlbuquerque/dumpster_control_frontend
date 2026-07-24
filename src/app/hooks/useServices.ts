import { useQuery } from "@tanstack/react-query";
import { servicesService } from "../services/servicesService";

export function useServices() {
  const { data, isFetching } = useQuery({
    queryKey: ["services"],
    queryFn: () => servicesService.getAll(),
    staleTime: Infinity,
  });

  return {
    services: data ?? [],
    isLoading: isFetching,
  };
}
