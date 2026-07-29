import { useQuery } from "@tanstack/react-query";
import { serviceOrdersService } from "../services/serviceOrdersService";

/** Intervalo de polling enquanto a geocodificação não termina. */
const GEOCODE_POLL_INTERVAL = 2500;

export function useServiceOrder(id: string | undefined) {
  const { data, isFetching } = useQuery({
    queryKey: ["service-orders", id],
    queryFn: () => serviceOrdersService.getById(id!),
    enabled: !!id,
    // Sem staleTime: a OS é refeita enquanto o geocode está PENDING.
    refetchInterval: (query) =>
      query.state.data?.geocodeStatus === "PENDING"
        ? GEOCODE_POLL_INTERVAL
        : false,
  });

  return {
    serviceOrder: data,
    // Só o carregamento inicial: o polling do geocode não deve piscar a tela.
    isLoading: isFetching && !data,
  };
}
