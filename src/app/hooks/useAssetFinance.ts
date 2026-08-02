import { useQuery } from "@tanstack/react-query";
import { assetsService } from "../services/assetsService";

export function useFuelings(assetId: string | undefined, enabled = true) {
  const { data, isFetching } = useQuery({
    queryKey: ["assets", assetId, "fuelings"],
    queryFn: () => assetsService.getFuelings(assetId!),
    // Só faz sentido em VEHICLE/MACHINE: nos demais a API devolve 400.
    enabled: !!assetId && enabled,
    staleTime: Infinity,
  });

  return { fuelings: data ?? [], isLoading: isFetching && !data };
}

export function useAssetExpenses(assetId: string | undefined) {
  const { data, isFetching } = useQuery({
    queryKey: ["assets", assetId, "expenses"],
    queryFn: () => assetsService.getExpenses({ assetId: assetId! }),
    enabled: !!assetId,
    staleTime: Infinity,
  });

  return { expenses: data ?? [], isLoading: isFetching && !data };
}
