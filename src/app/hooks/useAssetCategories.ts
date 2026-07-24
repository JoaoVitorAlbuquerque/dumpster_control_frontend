import { useQuery } from "@tanstack/react-query";
import { assetCategoriesService } from "../services/assetCategoriesService";

export function useAssetCategories() {
  const { data, isFetching } = useQuery({
    queryKey: ["asset-categories"],
    queryFn: () => assetCategoriesService.getAll(),
    staleTime: Infinity,
  });

  return {
    categories: data ?? [],
    isLoading: isFetching,
  };
}
