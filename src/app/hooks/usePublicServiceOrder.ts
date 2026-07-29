import { useQuery } from "@tanstack/react-query";
import { publicPortalService } from "../services/publicPortalService";

/** Intervalo de polling enquanto a geocodificação não termina. */
const GEOCODE_POLL_INTERVAL = 2500;

export function usePublicServiceOrder(protocol: string | undefined) {
  const { data, isFetching, isError } = useQuery({
    queryKey: ["public-service-orders", protocol],
    queryFn: () => publicPortalService.getServiceOrderByProtocol(protocol!),
    enabled: !!protocol,
    retry: false,
    // Sem staleTime: refaz o acompanhamento enquanto o geocode está PENDING.
    refetchInterval: (query) =>
      query.state.data?.geocodeStatus === "PENDING"
        ? GEOCODE_POLL_INTERVAL
        : false,
  });

  return {
    tracking: data,
    // Só o carregamento inicial: o polling do geocode não deve piscar a tela.
    isLoading: isFetching && !data,
    isError,
  };
}
