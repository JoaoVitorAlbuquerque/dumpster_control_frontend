import { DownloadIcon, FileSpreadsheet, FilterIcon, X } from "lucide-react";
import { ResetIcon } from "@radix-ui/react-icons";
import { cn } from "../../../app/utils/cn";
import { CalendarCheckIcon } from "../../components/icons/CalendarCheckIcon";
import { Spinner } from "../../components/Spinner";
import { FiltersModal } from "./components/FiltersModal";
import { ServiceOrdersTable } from "./components/ServiceOrdersTable";
import { useServiceOrdersListController } from "./useServiceOrdersListController";

export function ServiceOrdersListPage() {
  const {
    orders,
    isLoading,
    filters,
    hasActiveFilters,
    stateOptions,
    isFiltersModalOpen,
    isTodayFilterActive,
    totalCount,
    totalPages,
    from,
    to,
    page,
    perPage,
    goToFirstPage,
    goToPreviousPage,
    goToNextPage,
    goToLastPage,
    handleApplyFilters,
    handleResetFilters,
    handleTodayFilter,
    handleOpenFiltersModal,
    handleCloseFiltersModal,
    handleView,
    selectedForPdf,
    toggleSelectForPdf,
    toggleSelectAllOnPage,
    clearPdfSelection,
    downloadTodayPdf,
    downloadSelectedPdf,
    generateAsyncReport,
    isGeneratingAsyncReport,
    isLoadingDownloadPdf,
  } = useServiceOrdersListController();

  return (
    <div>
      <div className="mb-4 bg-white flex flex-col sm:flex-row sm:items-center justify-between rounded-md px-4 py-3 gap-3">
        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={handleOpenFiltersModal}
            className="flex items-center gap-1 cursor-pointer disabled:cursor-wait p-2 rounded-md bg-gray-200 hover:bg-gray-100 transition-colors"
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

          <button
            type="button"
            onClick={handleTodayFilter}
            className={cn(
              "flex items-center gap-1 cursor-pointer p-2 rounded-md transition-colors",
              isTodayFilterActive
                ? "bg-teal-600 text-white hover:bg-teal-700"
                : "bg-gray-200 hover:bg-gray-100",
            )}
          >
            <CalendarCheckIcon className="w-5 h-5 shrink-0" />
            <span className="hidden sm:inline">Pedidos do dia</span>
            {isTodayFilterActive && <X size={14} />}
          </button>

          {/* PDF do dia — só aparece com o filtro do dia ativo */}
          {isTodayFilterActive && (
            <button
              type="button"
              onClick={downloadTodayPdf}
              className="flex items-center gap-1 cursor-pointer p-2 rounded-md bg-green-600 text-white hover:bg-green-700 transition-colors"
            >
              <DownloadIcon className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">
                Exportar PDF
                {selectedForPdf.size > 0
                  ? ` (${selectedForPdf.size} selecionados)`
                  : " (todos)"}
              </span>
              {/* Contador só no mobile quando há seleção */}
              {selectedForPdf.size > 0 && (
                <span className="sm:hidden text-xs bg-white text-green-700 rounded-full px-1.5 font-bold">
                  {selectedForPdf.size}
                </span>
              )}
            </button>
          )}

          {/* Exportar selecionados — com ≥1 linha marcada, em qualquer filtro */}
          {selectedForPdf.size > 0 && !isTodayFilterActive && (
            <button
              type="button"
              onClick={downloadSelectedPdf}
              className="flex items-center gap-1 cursor-pointer p-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition-colors"
            >
              <DownloadIcon className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">
                Exportar {selectedForPdf.size} selecionado(s)
              </span>
              <span className="sm:hidden text-xs bg-white text-blue-700 rounded-full px-1.5 font-bold">
                {selectedForPdf.size}
              </span>
            </button>
          )}

          {/* Gera o mesmo PDF via fila assíncrona (acompanhado em /report-jobs) */}
          {selectedForPdf.size > 0 && (
            <button
              type="button"
              onClick={generateAsyncReport}
              disabled={isGeneratingAsyncReport}
              className="flex items-center gap-1 cursor-pointer disabled:cursor-wait p-2 rounded-md bg-gray-200 hover:bg-gray-100 transition-colors"
            >
              <FileSpreadsheet className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">
                Gerar relatório (assíncrono)
              </span>
            </button>
          )}

          {selectedForPdf.size > 0 && (
            <button
              type="button"
              onClick={clearPdfSelection}
              className="flex items-center gap-1 cursor-pointer p-2 rounded-md bg-gray-200 hover:bg-gray-100 transition-colors text-sm"
            >
              <ResetIcon className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">Limpar seleção</span>
            </button>
          )}
        </div>

        {totalCount > 0 && (
          <span className="text-sm text-gray-600 sm:ml-auto whitespace-nowrap">
            Mostrando registros do <span className="font-bold">{from}</span> ao{" "}
            <span className="font-bold">{to}</span> de{" "}
            <span className="font-bold">{totalCount}</span> registros
          </span>
        )}
      </div>

      <ServiceOrdersTable
        orders={orders}
        isLoading={isLoading}
        totalCount={totalCount}
        page={page}
        perPage={perPage}
        totalPages={totalPages}
        onGoToFirstPage={goToFirstPage}
        onGoToPreviousPage={goToPreviousPage}
        onGoToNextPage={goToNextPage}
        onGoToLastPage={goToLastPage}
        onView={handleView}
        selectedForPdf={selectedForPdf}
        onToggleSelectForPdf={toggleSelectForPdf}
        onToggleSelectAllOnPage={toggleSelectAllOnPage}
      />

      {isFiltersModalOpen && (
        <FiltersModal
          onClose={handleCloseFiltersModal}
          initialFilters={filters}
          stateOptions={stateOptions}
          onApplyFilters={handleApplyFilters}
        />
      )}

      {isLoadingDownloadPdf && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white rounded-md p-6 flex flex-col items-center gap-4">
            <Spinner className="w-6 h-6" />
            <span className="text-gray-700">Gerando PDF, aguarde...</span>
          </div>
        </div>
      )}
    </div>
  );
}
