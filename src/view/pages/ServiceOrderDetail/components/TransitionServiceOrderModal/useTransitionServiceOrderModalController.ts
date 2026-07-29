import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { serviceOrdersService } from "../../../../../app/services/serviceOrdersService";
import { getAssetErrorMessage } from "../../../../../app/utils/getAssetErrorMessage";

export function useTransitionServiceOrderModalController(
  orderId: string,
  onClose: () => void,
) {
  const [toStateId, setToStateId] = useState("");
  const [note, setNote] = useState("");
  const queryClient = useQueryClient();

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
    handleSubmit,
  };
}
