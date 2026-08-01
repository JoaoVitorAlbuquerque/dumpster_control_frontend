import { useQuery } from "@tanstack/react-query";
import { publicPortalService } from "../services/publicPortalService";

/** Identidade da prefeitura, lida uma vez no boot do portal. */
export function usePublicTenant() {
  const { data, isFetching } = useQuery({
    queryKey: ["public-tenant"],
    queryFn: () => publicPortalService.getTenant(),
    staleTime: Infinity,
  });

  return {
    tenant: data,
    isLoading: isFetching && !data,
  };
}
