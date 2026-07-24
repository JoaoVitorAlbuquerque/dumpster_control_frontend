import { FilterIcon, PlusIcon, SearchIcon } from "lucide-react";
import { ResetIcon } from "@radix-ui/react-icons";
import { AssetsList } from "./components/AssetsList";
import { AssetFiltersModal } from "./components/AssetFiltersModal";
import { DeleteAssetModal } from "./modals/DeleteAssetModal";
import { useAssetsPageController } from "./useAssetsPageController";

export function AssetsPage() {
  const {
    assets,
    isLoading,
    totalCount,
    from,
    to,
    page,
    limit,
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
  } = useAssetsPageController();

  return (
    <div>
      <div className="mb-4 bg-white flex flex-col sm:flex-row sm:items-center justify-between rounded-md px-4 py-3 gap-3">
        <div className="flex items-center gap-2 flex-wrap flex-1">
          <div className="relative flex-1 min-w-[160px] max-w-xs">
            <SearchIcon className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder="Buscar por código ou nome..."
              className="w-full pl-9 pr-3 py-2 rounded-md border border-gray-300 text-sm outline-none focus:border-gray-500"
            />
          </div>

          <button
            type="button"
            onClick={handleOpenFiltersModal}
            className="flex items-center gap-1 cursor-pointer p-2 rounded-md bg-gray-200 hover:bg-gray-100 transition-colors"
            disabled={isLoading}
          >
            <FilterIcon className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">Filtros</span>
          </button>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="flex items-center gap-1 cursor-pointer p-2 rounded-md bg-gray-200 hover:bg-gray-100 transition-colors"
            >
              <ResetIcon className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">Limpar Filtros</span>
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={handleCreateAsset}
          className="flex items-center justify-center gap-1 cursor-pointer p-2 rounded-md bg-teal-600 text-white hover:bg-teal-700 transition-colors"
        >
          <PlusIcon className="w-4 h-4 shrink-0" />
          <span>Novo ativo</span>
        </button>

        {totalCount !== undefined && totalCount > 0 && (
          <span className="text-sm text-gray-600 whitespace-nowrap">
            Mostrando <span className="font-bold">{from}</span> a{" "}
            <span className="font-bold">{to}</span> de{" "}
            <span className="font-bold">{totalCount}</span> ativos
          </span>
        )}
      </div>

      <AssetsList
        assets={assets}
        isLoading={isLoading}
        totalCount={totalCount}
        page={page}
        limit={limit}
        totalPages={totalPages}
        onGoToFirstPage={goToFirstPage}
        onGoToPreviousPage={goToPreviousPage}
        onGoToNextPage={goToNextPage}
        onGoToLastPage={goToLastPage}
        onView={handleViewAsset}
        onEdit={handleEditAsset}
        onDelete={handleOpenDeleteModal}
      />

      <AssetFiltersModal
        open={isFiltersModalOpen}
        onClose={handleCloseFiltersModal}
        initialFilters={filters}
        onApplyFilters={handleApplyFilters}
      />

      {assetBeingDeleted && (
        <DeleteAssetModal
          asset={assetBeingDeleted}
          onClose={handleCloseDeleteModal}
        />
      )}
    </div>
  );
}
