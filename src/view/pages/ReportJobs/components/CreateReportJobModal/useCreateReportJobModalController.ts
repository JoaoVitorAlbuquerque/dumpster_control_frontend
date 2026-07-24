import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { reportsService } from "../../../../../app/services/reportsService";
import { getApiErrorMessage } from "../../../../../app/utils/getApiErrorMessage";
import type { Status } from "../../../../../app/services/requestsService/getAll";
import { requestStatusOptions } from "../../../../../app/config/requestOptions";

export function useCreateReportJobModalController(
  onCreated: (jobId: string) => void,
  onClose: () => void,
) {
  const [startDate, setStartDate] = useState<Date>();
  const [endDate, setEndDate] = useState<Date>();
  const [status, setStatus] = useState<Status>();

  const { isPending: isLoading, mutateAsync } = useMutation({
    mutationFn: async () => {
      return reportsService.create({
        type: "REQUESTS_EXCEL",
        filters: {
          startDate: startDate?.toISOString(),
          endDate: endDate?.toISOString(),
          status,
        },
      });
    },
  });

  async function handleSubmit() {
    try {
      const job = await mutateAsync();

      toast.success("Relatório sendo gerado! Acompanhe o status na lista.");
      onCreated(job.id);
      onClose();
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Erro ao gerar o relatório."));
    }
  }

  return {
    startDate,
    setStartDate,
    endDate,
    setEndDate,
    status,
    setStatus,
    statusOptions: requestStatusOptions,
    isLoading,
    handleSubmit,
  };
}
