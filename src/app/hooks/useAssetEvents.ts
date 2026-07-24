import { useQuery } from "@tanstack/react-query";
import { assetsService } from "../services/assetsService";

export function useAssetEvents(assetId: string) {
  const { data, isFetching } = useQuery({
    queryKey: ["assets", assetId, "events"],
    queryFn: () => assetsService.getEvents(assetId),
    staleTime: Infinity,
  });

  return {
    events: data ?? [],
    isLoading: isFetching,
  };
}
