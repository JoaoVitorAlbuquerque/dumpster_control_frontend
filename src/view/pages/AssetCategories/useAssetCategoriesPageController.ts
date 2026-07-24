import { useState } from "react";
import { useAssetCategories } from "../../../app/hooks/useAssetCategories";
import type { AssetCategory } from "../../../app/entities/AssetCategory";

export function useAssetCategoriesPageController() {
  const { categories, isLoading } = useAssetCategories();

  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [categoryBeingEdited, setCategoryBeingEdited] =
    useState<AssetCategory | null>(null);
  const [categoryBeingDeleted, setCategoryBeingDeleted] =
    useState<AssetCategory | null>(null);

  function handleOpenCreateModal() {
    setCategoryBeingEdited(null);
    setIsFormModalOpen(true);
  }

  function handleOpenEditModal(category: AssetCategory) {
    setCategoryBeingEdited(category);
    setIsFormModalOpen(true);
  }

  function handleCloseFormModal() {
    setIsFormModalOpen(false);
    setCategoryBeingEdited(null);
  }

  function handleOpenDeleteModal(category: AssetCategory) {
    setCategoryBeingDeleted(category);
  }

  function handleCloseDeleteModal() {
    setCategoryBeingDeleted(null);
  }

  return {
    categories,
    isLoading,
    isFormModalOpen,
    categoryBeingEdited,
    categoryBeingDeleted,
    handleOpenCreateModal,
    handleOpenEditModal,
    handleCloseFormModal,
    handleOpenDeleteModal,
    handleCloseDeleteModal,
  };
}
