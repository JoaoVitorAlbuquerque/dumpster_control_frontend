import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { maintenancesService } from "../../app/services/maintenancesService";
import { maintenanceTypeOptions } from "../../app/config/maintenanceOptions";
import { getApiErrorMessage } from "../../app/utils/getApiErrorMessage";
import type { MaintenanceType } from "../../app/entities/Maintenance";
import { Modal } from "./Modal";
import { Input } from "./Input";
import { Select } from "./Select";
import { FormTextarea } from "./FormTextarea";
import { Button } from "./Button";

interface MaintenanceFormModalProps {
  /** Ativo de origem: a manutenção é sempre aberta a partir dele. */
  assetId: string;
  assetLabel: string;
  onClose(): void;
}

export function MaintenanceFormModal({
  assetId,
  assetLabel,
  onClose,
}: MaintenanceFormModalProps) {
  const [type, setType] = useState<MaintenanceType>("PREVENTIVE");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [scheduledFor, setScheduledFor] = useState("");
  const [supplier, setSupplier] = useState("");
  const [startNow, setStartNow] = useState(false);

  const queryClient = useQueryClient();

  const { mutateAsync, isPending: isLoading } = useMutation({
    mutationFn: async () =>
      maintenancesService.create({
        assetId,
        type,
        title,
        description: description || undefined,
        scheduledFor: scheduledFor
          ? new Date(scheduledFor).toISOString()
          : undefined,
        supplier: supplier || undefined,
        startNow,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["maintenances"] });
      queryClient.invalidateQueries({ queryKey: ["assets"] });
      queryClient.invalidateQueries({ queryKey: ["services"] });
      queryClient.invalidateQueries({ queryKey: ["maintenance-plans"] });
    },
  });

  async function handleSubmit() {
    if (!title.trim()) {
      toast.error("Informe o título da manutenção.");
      return;
    }

    try {
      await mutateAsync();
      toast.success("Manutenção aberta!");
      onClose();
    } catch (error) {
      // Com startNow, um 409 aqui significa ativo preso a uma OS aberta —
      // a mensagem da API já cita o protocolo.
      toast.error(getApiErrorMessage(error, "Erro ao abrir a manutenção."));
    }
  }

  return (
    <Modal title="Nova manutenção" open onClose={onClose}>
      <div className="space-y-2">
        <p className="text-sm text-gray-600">{assetLabel}</p>

        <Select
          placeholder="Tipo *"
          value={type}
          onChange={(value) => setType(value as MaintenanceType)}
          options={maintenanceTypeOptions}
        />

        <Input
          name="title"
          placeholder="Título *"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />

        <Input
          name="scheduledFor"
          type="datetime-local"
          placeholder="Data prevista"
          value={scheduledFor}
          onChange={(event) => setScheduledFor(event.target.value)}
        />

        <Input
          name="supplier"
          placeholder="Fornecedor/oficina"
          value={supplier}
          onChange={(event) => setSupplier(event.target.value)}
        />

        <FormTextarea
          name="description"
          label="Descrição (opcional)"
          placeholder="O que será feito..."
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />

        <label className="flex items-center gap-2 text-sm text-gray-700 pt-1">
          <input
            type="checkbox"
            className="w-4 h-4 accent-teal-600"
            checked={startNow}
            onChange={(event) => setStartNow(event.target.checked)}
          />
          Iniciar agora
        </label>

        {startNow && (
          <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
            O ativo ficará indisponível para novas ordens de serviço até a
            manutenção ser finalizada.
          </p>
        )}
      </div>

      <Button
        className="w-full mt-8"
        isLoading={isLoading}
        disabled={isLoading}
        onClick={handleSubmit}
      >
        Abrir manutenção
      </Button>
    </Modal>
  );
}
