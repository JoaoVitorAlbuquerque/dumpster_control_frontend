import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useMaintenances } from "../../../app/hooks/useMaintenances";
import { useAssets } from "../../../app/hooks/useAssets";
import { maintenancesService } from "../../../app/services/maintenancesService";
import { getApiErrorMessage } from "../../../app/utils/getApiErrorMessage";
import type { Maintenance } from "../../../app/entities/Maintenance";
import type { MaintenanceFilters } from "../../../app/services/maintenancesService";

const LIMIT = 20;

export function useMaintenancesPageController() {
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState<MaintenanceFilters>({});
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [finishing, setFinishing] = useState<Maintenance | null>(null);
  const [cancelling, setCancelling] = useState<Maintenance | null>(null);

  const { maintenances, totalCount, isLoading } = useMaintenances({
    ...filters,
    page,
    limit: LIMIT,
  });

  // Lista ampla só para popular o select de ativo do formulário.
  const { assets } = useAssets({}, 1, 200);
  const queryClient = useQueryClient();

  function invalidate() {
    queryClient.invalidateQueries({ queryKey: ["maintenances"] });
    // Iniciar/finalizar muda o status do ativo e a lista de disponíveis.
    queryClient.invalidateQueries({ queryKey: ["assets"] });
    queryClient.invalidateQueries({ queryKey: ["services"] });
    queryClient.invalidateQueries({ queryKey: ["maintenance-plans"] });
  }

  const { mutateAsync: startAsync, isPending: isStarting } = useMutation({
    mutationFn: async (id: string) => maintenancesService.start(id),
    onSuccess: invalidate,
  });

  async function handleStart(maintenance: Maintenance) {
    try {
      await startAsync(maintenance.id);
      toast.success("Manutenção iniciada. O ativo está indisponível.");
    } catch (error) {
      // O 409 já vem com a mensagem pronta citando a OS que prende o ativo.
      toast.error(
        getApiErrorMessage(error, "Não foi possível iniciar a manutenção."),
      );
    }
  }

  function handleFilterChange(key: keyof MaintenanceFilters, value: string) {
    setPage(1);
    setFilters((previous) => ({ ...previous, [key]: value || undefined }));
  }

  const assetOptions = assets.map((asset) => ({
    value: asset.id,
    label: `${asset.code} — ${asset.name}`,
  }));

  return {
    maintenances,
    totalCount,
    isLoading,
    page,
    setPage,
    totalPages: Math.max(1, Math.ceil(totalCount / LIMIT)),
    filters,
    handleFilterChange,
    assetOptions,
    isFormOpen,
    openForm: () => setIsFormOpen(true),
    closeForm: () => setIsFormOpen(false),
    handleStart,
    isStarting,
    finishing,
    setFinishing,
    cancelling,
    setCancelling,
  };
}
