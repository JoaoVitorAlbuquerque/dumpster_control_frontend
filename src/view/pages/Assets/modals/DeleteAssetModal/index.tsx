import type { Asset } from "../../../../../app/entities/Asset";
import { ConfirmModal } from "../../../../components/ConfirmModal";
import { useDeleteAssetModalController } from "./useDeleteAssetModalController";

interface DeleteAssetModalProps {
  onClose(): void;
  asset: Asset | null;
}

export function DeleteAssetModal({ onClose, asset }: DeleteAssetModalProps) {
  const { handleDelete, isLoading } = useDeleteAssetModalController(
    onClose,
    asset,
  );

  return (
    <ConfirmModal
      title="Tem certeza que deseja desativar o ativo?"
      description="O ativo será marcado como inativo e ficará indisponível para uso."
      onClose={onClose}
      onConfirm={handleDelete}
      isLoading={isLoading}
    />
  );
}
