import { PlusIcon } from "lucide-react";
import { Button } from "../../components/Button";
import { ConfirmModal } from "../../components/ConfirmModal";
import { Select } from "../../components/Select";
import { Spinner } from "../../components/Spinner";
import {
  reportStatusOptions,
  reportTypeOptions,
} from "../../../app/config/reportOptions";
import { CreateReportJobModal } from "./components/CreateReportJobModal";
import { ReportJobCard } from "./components/ReportJobCard";
import { useReportJobsPageController } from "./useReportJobsPageController";

export function ReportJobsPage() {
  const {
    reports,
    isLoading,
    page,
    setPage,
    totalPages,
    filters,
    handleFilterChange,
    isCreateModalOpen,
    handleOpenCreateModal,
    handleCloseCreateModal,
    downloadingId,
    handleDownload,
    deleting,
    setDeleting,
    isDeleting,
    handleConfirmDelete,
  } = useReportJobsPageController();

  return (
    <div>
      <div className="mb-4 bg-white flex flex-col sm:flex-row sm:items-center justify-between rounded-md px-4 py-3 gap-3">
        <h1 className="text-lg font-semibold text-gray-800">Relatórios</h1>

        <Button
          type="button"
          onClick={handleOpenCreateModal}
          className="w-full sm:w-auto"
        >
          <div className="flex items-center justify-center gap-1">
            <PlusIcon className="w-4 h-4" />
            <span>Gerar relatório</span>
          </div>
        </Button>
      </div>

      <div className="mb-4 bg-white rounded-md px-4 py-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
        <Select
          placeholder="Tipo"
          value={filters.type ?? ""}
          onChange={(value) => handleFilterChange("type", value)}
          options={reportTypeOptions}
        />

        <Select
          placeholder="Status"
          value={filters.status ?? ""}
          onChange={(value) => handleFilterChange("status", value)}
          options={reportStatusOptions}
        />
      </div>

      <div className="bg-[#f1f3f5] rounded-2xl w-full px-4 pb-4 pt-3 space-y-3">
        {isLoading && (
          <div className="w-full py-10 flex items-center justify-center">
            <Spinner className="w-6 h-6" />
          </div>
        )}

        {!isLoading && reports.length === 0 && (
          <p className="text-center text-gray-500 py-10">
            Nenhum relatório encontrado.
          </p>
        )}

        {reports.map((report) => (
          <ReportJobCard
            key={report.id}
            report={report}
            isDownloading={downloadingId === report.id}
            onDownload={handleDownload}
            onDelete={setDeleting}
          />
        ))}

        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-3 pt-2">
            <Button
              type="button"
              variant="ghost"
              disabled={page <= 1}
              onClick={() => setPage(page - 1)}
            >
              Anterior
            </Button>

            <span className="text-sm text-gray-600">
              {page} de {totalPages}
            </span>

            <Button
              type="button"
              variant="ghost"
              disabled={page >= totalPages}
              onClick={() => setPage(page + 1)}
            >
              Próxima
            </Button>
          </div>
        )}
      </div>

      {isCreateModalOpen && (
        <CreateReportJobModal onClose={handleCloseCreateModal} />
      )}

      {deleting && (
        <ConfirmModal
          title="Excluir este relatório?"
          description="O arquivo gerado também será removido e não poderá ser baixado novamente."
          isLoading={isDeleting}
          onConfirm={handleConfirmDelete}
          onClose={() => setDeleting(null)}
        />
      )}
    </div>
  );
}
