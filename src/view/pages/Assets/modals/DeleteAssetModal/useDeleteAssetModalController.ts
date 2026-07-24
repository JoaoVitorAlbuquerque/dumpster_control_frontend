import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import type { Asset } from "../../../../../app/entities/Asset";
import { assetsService } from "../../../../../app/services/assetsService";
import { getApiErrorMessage } from "../../../../../app/utils/getApiErrorMessage";

export function useDeleteAssetModalController(
  onClose: () => void,
  asset: Asset | null,
) {
  const queryClient = useQueryClient();
  const { isPending: isLoading, mutateAsync } = useMutation({
    mutationFn: async (id: string) => assetsService.remove(id),
  });

  async function handleDelete() {
    try {
      await mutateAsync(asset!.id);

      queryClient.invalidateQueries({ queryKey: ["assets"] });
      toast.success("Ativo desativado com sucesso!");
      onClose();
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Erro ao desativar o ativo."));
    }
  }

  return {
    isLoading,
    handleDelete,
  };
}
