import { useQuery } from "@tanstack/react-query";
import { tenantsService } from "../services/tenantsService";

export function useCityBoundary(tenantId: string | undefined, enabled = true) {
  const { data, isFetching, isError } = useQuery({
    queryKey: ["tenants", tenantId, "city-boundary"],
    queryFn: () => tenantsService.getCityBoundary(tenantId!),
    enabled: !!tenantId && enabled,
    // 404 é o estado normal de "ainda não configurado", não vale repetir.
    retry: false,
    staleTime: Infinity,
  });

  return {
    boundary: data,
    isLoading: isFetching && !data,
    isError,
  };
}
