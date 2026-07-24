import { PlusIcon } from "lucide-react";
import { Button } from "../../components/Button";
import { CreateReportJobModal } from "./components/CreateReportJobModal";
import { ReportJobCard } from "./components/ReportJobCard";
import { useReportJobsPageController } from "./useReportJobsPageController";

export function ReportJobsPage() {
  const {
    jobIds,
    removeJobId,
    isCreateModalOpen,
    handleOpenCreateModal,
    handleCloseCreateModal,
    handleJobCreated,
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

      <div className="space-y-3">
        {jobIds.length === 0 && (
          <p className="text-center text-gray-500 py-6 bg-[#f1f3f5] rounded-2xl">
            Nenhum relatório gerado nesta sessão ainda.
          </p>
        )}

        {jobIds.map((jobId) => (
          <ReportJobCard key={jobId} jobId={jobId} onRemove={removeJobId} />
        ))}
      </div>

      {isCreateModalOpen && (
        <CreateReportJobModal
          onClose={handleCloseCreateModal}
          onCreated={handleJobCreated}
        />
      )}
    </div>
  );
}
