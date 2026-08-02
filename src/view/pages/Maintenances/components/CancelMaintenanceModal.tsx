import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { maintenancesService } from "../../../../app/services/maintenancesService";
import { getApiErrorMessage } from "../../../../app/utils/getApiErrorMessage";
import type { Maintenance } from "../../../../app/entities/Maintenance";
import { Modal } from "../../../components/Modal";
import { FormTextarea } from "../../../components/FormTextarea";
import { Button } from "../../../components/Button";

interface CancelMaintenanceModalProps {
  maintenance: Maintenance;
  onClose(): void;
}

export function CancelMaintenanceModal({
  maintenance,
  onClose,
}: CancelMaintenanceModalProps) {
  const [reason, setReason] = useState("");
  const queryClient = useQueryClient();

  const { mutateAsync, isPending: isLoading } = useMutation({
    mutationFn: async () =>
      maintenancesService.cancel({ id: maintenance.id, reason }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["maintenances"] });
      queryClient.invalidateQueries({ queryKey: ["assets"] });
      queryClient.invalidateQueries({ queryKey: ["services"] });
    },
  });

  async function handleSubmit() {
    if (!reason.trim()) {
      toast.error("Informe o motivo do cancelamento.");
      return;
    }

    try {
      await mutateAsync();
      toast.success("Manutenção cancelada.");
      onClose();
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Erro ao cancelar a manutenção."));
    }
  }

  return (
    <Modal title="Cancelar manutenção" open onClose={onClose}>
      <div className="space-y-2">
        <p className="text-sm text-gray-600">
          {maintenance.asset.code} — {maintenance.title}
        </p>

        <FormTextarea
          name="reason"
          label="Motivo do cancelamento *"
          placeholder="Explique por que a manutenção foi cancelada..."
          value={reason}
          onChange={(event) => setReason(event.target.value)}
        />
      </div>

      <Button
        className="w-full mt-8"
        isLoading={isLoading}
        disabled={isLoading}
        onClick={handleSubmit}
      >
        Cancelar manutenção
      </Button>
    </Modal>
  );
}
