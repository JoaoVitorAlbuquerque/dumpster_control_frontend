import { useQuery } from "@tanstack/react-query";
import { tenantsService } from "../services/tenantsService";

export function useIbgeStates() {
  const { data, isFetching } = useQuery({
    queryKey: ["ibge", "states"],
    queryFn: () => tenantsService.getIbgeStates(),
    staleTime: Infinity,
  });

  return { states: data ?? [], isLoadingStates: isFetching };
}

export function useIbgeMunicipalities(uf: string | undefined) {
  const { data, isFetching } = useQuery({
    queryKey: ["ibge", "municipalities", uf],
    queryFn: () => tenantsService.getIbgeMunicipalities(uf!),
    enabled: !!uf,
    staleTime: Infinity,
  });

  return {
    municipalities: data ?? [],
    isLoadingMunicipalities: isFetching,
  };
}
