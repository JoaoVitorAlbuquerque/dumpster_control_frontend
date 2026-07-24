import { useQuery } from "@tanstack/react-query";
import { assetsService } from "../services/assetsService";

export function useAssetAttachments(assetId: string) {
  const { data, isFetching } = useQuery({
    queryKey: ["assets", assetId, "attachments"],
    queryFn: () => assetsService.getAttachments(assetId),
    staleTime: Infinity,
  });

  return {
    attachments: data ?? [],
    isLoading: isFetching,
  };
}
