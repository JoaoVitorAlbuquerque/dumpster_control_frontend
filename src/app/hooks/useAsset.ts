import { useQuery } from "@tanstack/react-query";
import { assetsService } from "../services/assetsService";

export function useAsset(id: string | undefined) {
  const { data, isFetching } = useQuery({
    queryKey: ["assets", id],
    queryFn: () => assetsService.getById(id!),
    enabled: !!id,
    staleTime: Infinity,
  });

  return {
    asset: data,
    isLoading: isFetching,
  };
}
