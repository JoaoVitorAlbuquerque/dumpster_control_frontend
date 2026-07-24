import { useState } from "react";
import type { AssetFilters } from "../../../../../app/services/assetsService/getAll";
import { useAssetCategories } from "../../../../../app/hooks/useAssetCategories";
import {
  assetKindOptions,
  assetStatusOptions,
} from "../../../../../app/config/assetOptions";

export function useAssetFiltersModalController(
  initialFilters: Omit<AssetFilters, "search"> = {},
) {
  const [kind, setKind] = useState(initialFilters.kind);
  const [status, setStatus] = useState(initialFilters.status);
  const [categoryId, setCategoryId] = useState(initialFilters.categoryId);

  const { categories } = useAssetCategories();

  const categoryOptions = categories
    .filter((category) => !kind || category.kind === kind)
    .map((category) => ({
      value: category.id,
      label: category.name,
    }));

  return {
    kind,
    setKind,
    status,
    setStatus,
    categoryId,
    setCategoryId,
    categoryOptions,
    kindOptions: assetKindOptions,
    statusOptions: assetStatusOptions,
  };
}
