import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { serviceOrdersService } from "../../../../../app/services/serviceOrdersService";
import { getDivergenceErrorMessage } from "../../../../../app/utils/getDivergenceErrorMessage";
import type { ServiceOrderDivergence } from "../../../../../app/entities/ServiceOrder";

export function useDivergenceFormModalController(
  orderId: string,
  divergence: ServiceOrderDivergence | undefined,
  onClose: () => void,
) {
  const [text, setText] = useState("");
  const queryClient = useQueryClient();

  const isResolving = !!divergence;

  const { isPending: isLoading, mutateAsync } = useMutation({
    mutationFn: async () =>
      divergence
        ? serviceOrdersService.resolveDivergence({
            id: orderId,
            divergenceId: divergence.id,
            resolution: text.trim() || undefined,
          })
        : serviceOrdersService.openDivergence({
            id: orderId,
            reason: text.trim(),
          }),
    // O detalhe recalcula `timing` e `divergences`; a listagem, o badge de travada.
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["service-orders"] }),
  });

  async function handleSubmit() {
    // Só o motivo é obrigatório: resolver sem descrever como é caso legítimo.
    if (!isResolving && !text.trim()) {
      toast.error("Descreva o que impede a OS de seguir.");
      return;
    }

    try {
      await mutateAsync();

      toast.success(
        isResolving
          ? "Divergência resolvida. A OS voltou a andar."
          : "Divergência registrada. A OS ficou travada até ser resolvida.",
      );
      onClose();
    } catch (error) {
      toast.error(
        getDivergenceErrorMessage(
          error,
          isResolving
            ? "Erro ao resolver a divergência."
            : "Erro ao registrar a divergência.",
        ),
      );
    }
  }

  return {
    text,
    setText,
    isResolving,
    isLoading,
    handleSubmit,
  };
}
