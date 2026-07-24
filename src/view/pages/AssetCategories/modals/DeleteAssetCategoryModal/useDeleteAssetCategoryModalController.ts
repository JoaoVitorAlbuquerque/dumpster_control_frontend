import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import type { AssetCategory } from "../../../../../app/entities/AssetCategory";
import { assetCategoriesService } from "../../../../../app/services/assetCategoriesService";
import { getApiErrorMessage } from "../../../../../app/utils/getApiErrorMessage";

export function useDeleteAssetCategoryModalController(
  onClose: () => void,
  category: AssetCategory | null,
) {
  const queryClient = useQueryClient();
  const { isPending: isLoading, mutateAsync } = useMutation({
    mutationFn: async (id: string) => assetCategoriesService.remove(id),
  });

  async function handleDelete() {
    try {
      await mutateAsync(category!.id);

      queryClient.invalidateQueries({ queryKey: ["asset-categories"] });
      toast.success("Categoria excluída com sucesso!");
      onClose();
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Erro ao excluir a categoria."));
    }
  }

  return {
    isLoading,
    handleDelete,
  };
}
