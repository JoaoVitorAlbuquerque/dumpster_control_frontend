import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import type { Tenant } from "../../../../../app/entities/Tenant";
import { tenantsService } from "../../../../../app/services/tenantsService";
import { getApiErrorMessage } from "../../../../../app/utils/getApiErrorMessage";

export function useDeactivateTenantModalController(
  onClose: () => void,
  tenant: Tenant | null,
) {
  const queryClient = useQueryClient();
  const { isPending: isLoading, mutateAsync } = useMutation({
    mutationFn: async (id: string) => tenantsService.deactivate(id),
  });

  async function handleDeactivate() {
    try {
      await mutateAsync(tenant!.id);

      queryClient.invalidateQueries({ queryKey: ["tenants"] });
      toast.success("Prefeitura desativada com sucesso!");
      onClose();
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Erro ao desativar a prefeitura."));
    }
  }

  return {
    isLoading,
    handleDeactivate,
  };
}
