import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { serviceOrdersService } from "../../../../../app/services/serviceOrdersService";
import { getApiErrorMessage } from "../../../../../app/utils/getApiErrorMessage";

export function useAssignServiceOrderModalController(
  orderId: string,
  onClose: () => void,
) {
  const [assignedToId, setAssignedToId] = useState("");
  const queryClient = useQueryClient();

  const { isPending: isLoading, mutateAsync } = useMutation({
    mutationFn: async () =>
      serviceOrdersService.assign({ id: orderId, assignedToId }),
  });

  async function handleSubmit() {
    if (!assignedToId) {
      toast.error("Informe o ID do operador.");
      return;
    }

    try {
      await mutateAsync();

      queryClient.invalidateQueries({ queryKey: ["service-orders"] });
      toast.success("Ordem de serviço atribuída com sucesso!");
      onClose();
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Erro ao atribuir a ordem de serviço."));
    }
  }

  return {
    assignedToId,
    setAssignedToId,
    isLoading,
    handleSubmit,
  };
}
