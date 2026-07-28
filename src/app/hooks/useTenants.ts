import { useQuery } from "@tanstack/react-query";
import { tenantsService } from "../services/tenantsService";

export function useTenants() {
  const { data, isFetching } = useQuery({
    queryKey: ["tenants"],
    queryFn: () => tenantsService.getAll(),
    staleTime: Infinity,
  });

  return {
    tenants: data ?? [],
    isLoading: isFetching,
  };
}
