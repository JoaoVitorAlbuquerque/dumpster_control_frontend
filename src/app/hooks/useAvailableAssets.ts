import { useQuery } from "@tanstack/react-query";
import { servicesService } from "../services/servicesService";

/**
 * Ativos elegíveis para o serviço. A disponibilidade muda a todo momento
 * (outra OS pode tomar o ativo), então não cacheamos: sempre revalida.
 */
export function useAvailableAssets(serviceId: string | undefined) {
  const { data, isFetching, refetch } = useQuery({
    queryKey: ["services", serviceId, "available-assets"],
    queryFn: () => servicesService.getAvailableAssets(serviceId!),
    enabled: !!serviceId,
    staleTime: 0,
    gcTime: 0,
  });

  return {
    assets: data ?? [],
    isLoading: isFetching,
    refetchAssets: refetch,
  };
}
