import type { AssetCategory } from "../../../../../app/entities/AssetCategory";
import { ConfirmModal } from "../../../../components/ConfirmModal";
import { useDeleteAssetCategoryModalController } from "./useDeleteAssetCategoryModalController";

interface DeleteAssetCategoryModalProps {
  onClose(): void;
  category: AssetCategory | null;
}

export function DeleteAssetCategoryModal({
  onClose,
  category,
}: DeleteAssetCategoryModalProps) {
  const { handleDelete, isLoading } = useDeleteAssetCategoryModalController(
    onClose,
    category,
  );

  return (
    <ConfirmModal
      title="Tem certeza que deseja excluir a categoria?"
      description="Atenção: esta ação não poderá ser desfeita!"
      onClose={onClose}
      onConfirm={handleDelete}
      isLoading={isLoading}
    />
  );
}
