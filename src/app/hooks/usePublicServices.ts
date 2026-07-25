import { useQuery } from "@tanstack/react-query";
import { publicPortalService } from "../services/publicPortalService";

export function usePublicServices() {
  const { data, isFetching } = useQuery({
    queryKey: ["public-services"],
    queryFn: () => publicPortalService.getServices(),
    staleTime: Infinity,
  });

  return {
    services: data ?? [],
    isLoading: isFetching,
  };
}
