import { useQuery } from "@tanstack/react-query";
import { publicPortalService } from "../services/publicPortalService";

export function usePublicServiceOrder(protocol: string | undefined) {
  const { data, isFetching, isError } = useQuery({
    queryKey: ["public-service-orders", protocol],
    queryFn: () => publicPortalService.getServiceOrderByProtocol(protocol!),
    enabled: !!protocol,
    staleTime: Infinity,
    retry: false,
  });

  return {
    tracking: data,
    isLoading: isFetching,
    isError,
  };
}
