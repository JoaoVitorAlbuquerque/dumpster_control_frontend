import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { reportsService } from "../../../../../app/services/reportsService";
import { getApiErrorMessage } from "../../../../../app/utils/getApiErrorMessage";
import type { Status } from "../../../../../app/services/requestsService/getAll";
import { requestStatusOptions } from "../../../../../app/config/requestOptions";

export function useCreateReportJobModalController(onClose: () => void) {
  const [startDate, setStartDate] = useState<Date>();
  const [endDate, setEndDate] = useState<Date>();
  const [status, setStatus] = useState<Status>();

  const queryClient = useQueryClient();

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
    // O novo relatório entra na listagem da API; não há id para guardar.
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["reports"] }),
  });

  async function handleSubmit() {
    try {
      await mutateAsync();

      toast.success("Relatório sendo gerado! Acompanhe o status na lista.");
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
