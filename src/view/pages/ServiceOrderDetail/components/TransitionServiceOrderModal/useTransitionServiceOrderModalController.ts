import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { serviceOrdersService } from "../../../../../app/services/serviceOrdersService";
import type { ValidTransition } from "../../useServiceOrderDetailController";
import { getAssetErrorMessage } from "../../../../../app/utils/getAssetErrorMessage";

export function useTransitionServiceOrderModalController(
  orderId: string,
  validTransitions: ValidTransition[],
  onClose: () => void,
) {
  const [toStateId, setToStateId] = useState("");
  const [note, setNote] = useState("");
  const queryClient = useQueryClient();

  const selected = validTransitions.find(
    (transition) => transition.toStateId === toStateId,
  );

  // Cancelar exige motivo: é o texto que vai por e-mail ao solicitante.
  const isCancelling = selected?.toStateCategory === "CANCELLED";

  const { isPending: isLoading, mutateAsync } = useMutation({
    mutationFn: async () =>
      serviceOrdersService.transition({
        id: orderId,
        toStateId,
        note: note || undefined,
      }),
  });

  async function handleSubmit() {
    if (!toStateId) {
      toast.error("Selecione o próximo estado.");
      return;
    }

    if (isCancelling && !note.trim()) {
      toast.error("Informe o motivo do cancelamento.");
      return;
    }

    try {
      await mutateAsync();

      queryClient.invalidateQueries({ queryKey: ["service-orders"] });
      toast.success("Status atualizado com sucesso!");
      onClose();
    } catch (error) {
      // Cobre o 400 de "serviço exige ativo" ao entrar em execução.
      toast.error(getAssetErrorMessage(error));
    }
  }

  return {
    toStateId,
    setToStateId,
    note,
    setNote,
    isLoading,
    isCancelling,
    handleSubmit,
  };
}
