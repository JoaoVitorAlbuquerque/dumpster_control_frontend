import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { serviceOrdersService } from "../../../../../app/services/serviceOrdersService";
import { useAvailableAssets } from "../../../../../app/hooks/useAvailableAssets";
import { ASSET_KIND_LABELS } from "../../../../../app/config/assetOptions";
import {
  getAssetErrorMessage,
  isAssetConflictError,
} from "../../../../../app/utils/getAssetErrorMessage";

export function useAssetServiceOrderModalController(
  orderId: string,
  serviceId: string,
  onClose: () => void,
) {
  const [assetId, setAssetId] = useState("");
  const queryClient = useQueryClient();

  const { assets, isLoading: isLoadingAssets, refetchAssets } =
    useAvailableAssets(serviceId);

  const { isPending: isLoading, mutateAsync } = useMutation({
    mutationFn: async () =>
      serviceOrdersService.assignAsset({ id: orderId, assetId }),
  });

  async function handleAssign() {
    if (!assetId) {
      toast.error("Selecione um ativo.");
      return;
    }

    try {
      await mutateAsync();

      queryClient.invalidateQueries({ queryKey: ["service-orders"] });
      toast.success("Ativo atribuído com sucesso!");
      onClose();
    } catch (error) {
      toast.error(getAssetErrorMessage(error));

      // 409: outra OS tomou o ativo — recarrega a lista e deixa escolher outro.
      if (isAssetConflictError(error)) {
        setAssetId("");
        refetchAssets();
      }
    }
  }

  const assetOptions = assets.map((asset) => ({
    value: asset.id,
    label: `${asset.code} — ${asset.name} (${ASSET_KIND_LABELS[asset.kind]})`,
  }));

  return {
    assetId,
    setAssetId,
    assetOptions,
    isLoadingAssets,
    isLoading,
    handleAssign,
  };
}
