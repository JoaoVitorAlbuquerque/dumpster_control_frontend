import { useState } from "react";
import { useReportJobIds } from "../../../app/hooks/useReportJobIds";

export function useReportJobsPageController() {
  const { jobIds, addJobId, removeJobId } = useReportJobIds();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  function handleOpenCreateModal() {
    setIsCreateModalOpen(true);
  }

  function handleCloseCreateModal() {
    setIsCreateModalOpen(false);
  }

  function handleJobCreated(jobId: string) {
    addJobId(jobId);
  }

  return {
    jobIds,
    removeJobId,
    isCreateModalOpen,
    handleOpenCreateModal,
    handleCloseCreateModal,
    handleJobCreated,
  };
}
