import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { maintenancesService } from "../../../../app/services/maintenancesService";
import { getApiErrorMessage } from "../../../../app/utils/getApiErrorMessage";
import type { Maintenance } from "../../../../app/entities/Maintenance";
import { Modal } from "../../../components/Modal";
import { Input } from "../../../components/Input";
import { FormTextarea } from "../../../components/FormTextarea";
import { Button } from "../../../components/Button";

interface FinishMaintenanceModalProps {
  maintenance: Maintenance;
  onClose(): void;
}

function toNumber(value: string) {
  if (!value.trim()) return undefined;
  const parsed = Number(value.replace(",", "."));
  return Number.isNaN(parsed) ? undefined : parsed;
}

export function FinishMaintenanceModal({
  maintenance,
  onClose,
}: FinishMaintenanceModalProps) {
  const [partsCost, setPartsCost] = useState("");
  const [laborCost, setLaborCost] = useState("");
  const [supplier, setSupplier] = useState(maintenance.supplier ?? "");
  const [invoiceNumber, setInvoiceNumber] = useState("");
  const [meterReading, setMeterReading] = useState("");
  const [description, setDescription] = useState("");

  const queryClient = useQueryClient();
  const isMeterAsset =
    maintenance.asset.kind === "VEHICLE" || maintenance.asset.kind === "MACHINE";

  const { mutateAsync, isPending: isLoading } = useMutation({
    mutationFn: async () =>
      maintenancesService.finish({
        id: maintenance.id,
        partsCost: toNumber(partsCost),
        laborCost: toNumber(laborCost),
        supplier: supplier || undefined,
        invoiceNumber: invoiceNumber || undefined,
        meterReading: toNumber(meterReading),
        description: description || undefined,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["maintenances"] });
      queryClient.invalidateQueries({ queryKey: ["assets"] });
      queryClient.invalidateQueries({ queryKey: ["services"] });
      queryClient.invalidateQueries({ queryKey: ["maintenance-plans"] });
    },
  });

  async function handleSubmit() {
    try {
      await mutateAsync();
      toast.success("Manutenção finalizada. O ativo voltou a ficar disponível.");
      onClose();
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Erro ao finalizar a manutenção."));
    }
  }

  return (
    <Modal title="Finalizar manutenção" open onClose={onClose}>
      <div className="space-y-2">
        <p className="text-sm text-gray-600">
          {maintenance.asset.code} — {maintenance.title}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <Input
            name="partsCost"
            type="number"
            step="0.01"
            placeholder="Custo de peças"
            value={partsCost}
            onChange={(event) => setPartsCost(event.target.value)}
          />

          <Input
            name="laborCost"
            type="number"
            step="0.01"
            placeholder="Mão de obra"
            value={laborCost}
            onChange={(event) => setLaborCost(event.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <Input
            name="supplier"
            placeholder="Fornecedor"
            value={supplier}
            onChange={(event) => setSupplier(event.target.value)}
          />

          <Input
            name="invoiceNumber"
            placeholder="Nº da nota"
            value={invoiceNumber}
            onChange={(event) => setInvoiceNumber(event.target.value)}
          />
        </div>

        {isMeterAsset && (
          <>
            <Input
              name="meterReading"
              type="number"
              placeholder={
                maintenance.asset.kind === "VEHICLE"
                  ? "Odômetro no fechamento (km)"
                  : "Horímetro no fechamento (h)"
              }
              value={meterReading}
              onChange={(event) => setMeterReading(event.target.value)}
            />

            <p className="text-xs text-gray-500">
              Atualiza o ativo e serve de base para a próxima preventiva.
            </p>
          </>
        )}

        <FormTextarea
          name="description"
          label="O que foi feito (opcional)"
          placeholder="Descreva o serviço..."
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />

        <p className="text-xs text-gray-500">
          O custo total e a indisponibilidade são calculados pelo sistema.
        </p>
      </div>

      <Button
        className="w-full mt-8"
        isLoading={isLoading}
        disabled={isLoading}
        onClick={handleSubmit}
      >
        Finalizar
      </Button>
    </Modal>
  );
}
