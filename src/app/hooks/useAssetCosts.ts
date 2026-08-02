import { useQuery } from "@tanstack/react-query";
import { assetsService } from "../services/assetsService";
import type {
  AssetCostsParams,
  AssetCostsRankingParams,
} from "../services/assetsService/costs";

export function useAssetCosts(
  assetId: string | undefined,
  params: AssetCostsParams = {},
) {
  const { data, isFetching } = useQuery({
    queryKey: ["assets", assetId, "costs", params],
    queryFn: () => assetsService.getAssetCosts({ assetId: assetId!, ...params }),
    enabled: !!assetId,
    staleTime: Infinity,
  });

  return { costs: data, isLoading: isFetching && !data };
}

export function useAssetCostsRanking(params: AssetCostsRankingParams) {
  const { data, isFetching } = useQuery({
    queryKey: ["assets", "costs-ranking", params],
    queryFn: () => assetsService.getCostsRanking(params),
    staleTime: Infinity,
  });

  return {
    ranking: data?.data ?? [],
    period: data?.period,
    isLoading: isFetching && !data,
  };
}
