import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import type { Service } from "../../../../../app/entities/Service";
import { servicesService } from "../../../../../app/services/servicesService";
import { getApiErrorMessage } from "../../../../../app/utils/getApiErrorMessage";

export function useDeactivateServiceModalController(
  onClose: () => void,
  service: Service | null,
) {
  const queryClient = useQueryClient();
  const { isPending: isLoading, mutateAsync } = useMutation({
    mutationFn: async (id: string) =>
      servicesService.update({ id, isActive: false }),
  });

  async function handleDeactivate() {
    try {
      await mutateAsync(service!.id);

      queryClient.invalidateQueries({ queryKey: ["services"] });
      toast.success("Serviço desativado com sucesso!");
      onClose();
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Erro ao desativar o serviço."));
    }
  }

  return {
    isLoading,
    handleDeactivate,
  };
}
