import { useQuery } from "@tanstack/react-query";
import { assetsService } from "../services/assetsService";
import type { AssetFilters } from "../services/assetsService/getAll";

export function useAssets(filters: AssetFilters, page: number, limit: number) {
  const { data, isFetching, isLoading } = useQuery({
    queryKey: ["assets", filters, page, limit],
    queryFn: () => assetsService.getAll({ ...filters, page, limit }),
    staleTime: Infinity,
  });

  return {
    assets: data?.data ?? [],
    totalCount: data?.totalCount,
    isLoading: isFetching,
    isInitialLoading: isLoading,
  };
}
