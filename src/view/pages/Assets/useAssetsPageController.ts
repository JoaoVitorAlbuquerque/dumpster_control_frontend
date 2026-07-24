import { useCallback, useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAssets } from "../../../app/hooks/useAssets";
import { useDebounce } from "../../../app/hooks/useDebounce";
import { getAssetFiltersFromSearchParams } from "../../../app/utils/getAssetFiltersFromSearchParams";
import type { AssetFilters } from "../../../app/services/assetsService/getAll";
import type { Asset } from "../../../app/entities/Asset";

const LIMIT = 10;

export function useAssetsPageController() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialFilters = getAssetFiltersFromSearchParams(searchParams);
  const [filters, setFilters] = useState<AssetFilters>(initialFilters);
  const [searchInput, setSearchInput] = useState(initialFilters.search ?? "");
  const debouncedSearch = useDebounce(searchInput);

  const [page, setPage] = useState(1);
  const [isFiltersModalOpen, setIsFiltersModalOpen] = useState(false);
  const [assetBeingDeleted, setAssetBeingDeleted] = useState<Asset | null>(
    null,
  );

  useEffect(() => {
    setFilters((prev) => ({
      ...prev,
      search: debouncedSearch || undefined,
    }));
    setPage(1);

    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (debouncedSearch) next.set("search", debouncedSearch);
      else next.delete("search");
      return next;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch]);

  const { assets, isLoading, totalCount } = useAssets(filters, page, LIMIT);

  const totalPages = Math.ceil((totalCount ?? 0) / LIMIT);
  const from = (page - 1) * LIMIT + 1;
  const to = Math.min(page * LIMIT, totalCount ?? 0);

  const goToFirstPage = useCallback(() => setPage(1), []);
  const goToLastPage = useCallback(() => setPage(totalPages), [totalPages]);
  const goToPreviousPage = useCallback(() => {
    setPage((prev) => Math.max(1, prev - 1));
  }, []);
  const goToNextPage = useCallback(() => {
    setPage((prev) => Math.min(totalPages, prev + 1));
  }, [totalPages]);

  const handleOpenFiltersModal = useCallback(() => {
    setIsFiltersModalOpen(true);
  }, []);

  const handleCloseFiltersModal = useCallback(() => {
    setIsFiltersModalOpen(false);
  }, []);

  function handleApplyFilters(applied: Omit<AssetFilters, "search">) {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      (["kind", "status", "categoryId"] as const).forEach((key) => {
        if (applied[key]) next.set(key, applied[key]!);
        else next.delete(key);
      });
      return next;
    });

    setFilters((prev) => ({ ...prev, ...applied }));
    setPage(1);
    setIsFiltersModalOpen(false);
  }

  function handleResetFilters() {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.delete("kind");
      next.delete("status");
      next.delete("categoryId");
      return next;
    });

    setFilters((prev) => ({ search: prev.search }));
    setPage(1);
  }

  const hasActiveFilters = Boolean(
    filters.kind || filters.status || filters.categoryId,
  );

  function handleOpenDeleteModal(asset: Asset) {
    setAssetBeingDeleted(asset);
  }

  function handleCloseDeleteModal() {
    setAssetBeingDeleted(null);
  }

  function handleViewAsset(asset: Asset) {
    navigate(`/assets/${asset.id}`);
  }

  function handleEditAsset(asset: Asset) {
    navigate(`/assets/${asset.id}/edit`);
  }

  function handleCreateAsset() {
    navigate("/assets/new");
  }

  return {
    assets,
    isLoading,
    totalCount,
    from,
    to,
    page,
    limit: LIMIT,
    totalPages,
    goToFirstPage,
    goToPreviousPage,
    goToNextPage,
    goToLastPage,
    searchInput,
    setSearchInput,
    isFiltersModalOpen,
    filters,
    hasActiveFilters,
    handleOpenFiltersModal,
    handleCloseFiltersModal,
    handleApplyFilters,
    handleResetFilters,
    assetBeingDeleted,
    handleOpenDeleteModal,
    handleCloseDeleteModal,
    handleViewAsset,
    handleEditAsset,
    handleCreateAsset,
  };
}
