import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { maintenancePlansService } from "../../app/services/maintenancePlansService";
import { maintenanceTypeOptions } from "../../app/config/maintenanceOptions";
import { getApiErrorMessage } from "../../app/utils/getApiErrorMessage";
import type {
  MaintenancePlan,
  MaintenanceType,
} from "../../app/entities/Maintenance";
import { Modal } from "./Modal";
import { Input } from "./Input";
import { Select } from "./Select";
import { FormTextarea } from "./FormTextarea";
import { Button } from "./Button";
import { cn } from "../../app/utils/cn";

interface MaintenancePlanFormModalProps {
  /** Ativo de origem — presente quando criado a partir do detalhe do ativo. */
  assetId?: string;
  /** Categoria do ativo, para oferecer o plano em escopo de categoria. */
  categoryId?: string;
  categoryName?: string;
  plan?: MaintenancePlan | null;
  onClose(): void;
}

function toNumber(value: string) {
  if (!value.trim()) return undefined;
  const parsed = Number(value);
  return Number.isNaN(parsed) ? undefined : parsed;
}

export function MaintenancePlanFormModal({
  assetId,
  categoryId,
  categoryName,
  plan,
  onClose,
}: MaintenancePlanFormModalProps) {
  const isEditing = !!plan;

  const [name, setName] = useState(plan?.name ?? "");
  const [type, setType] = useState<MaintenanceType>(plan?.type ?? "PREVENTIVE");
  const [everyKm, setEveryKm] = useState(String(plan?.everyKm ?? ""));
  const [everyHours, setEveryHours] = useState(String(plan?.everyHours ?? ""));
  const [everyDays, setEveryDays] = useState(String(plan?.everyDays ?? ""));
  const [estimatedCost, setEstimatedCost] = useState(
    String(plan?.estimatedCost ?? ""),
  );
  const [description, setDescription] = useState(plan?.description ?? "");
  // Um plano aponta para um ativo OU uma categoria, nunca os dois.
  const [scope, setScope] = useState<"asset" | "category">(
    plan?.categoryId ? "category" : "asset",
  );

  const queryClient = useQueryClient();

  const { mutateAsync, isPending: isLoading } = useMutation({
    mutationFn: async () => {
      const payload = {
        name,
        type,
        everyKm: toNumber(everyKm),
        everyHours: toNumber(everyHours),
        everyDays: toNumber(everyDays),
        estimatedCost: toNumber(estimatedCost),
        description: description || undefined,
      };

      if (plan) {
        return maintenancePlansService.update({ id: plan.id, ...payload });
      }

      return maintenancePlansService.create({
        ...payload,
        ...(scope === "category"
          ? { categoryId }
          : { assetId }),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["maintenance-plans"] });
    },
  });

  async function handleSubmit() {
    if (!name.trim()) {
      toast.error("Informe o nome do plano.");
      return;
    }

    if (!everyKm && !everyHours && !everyDays) {
      toast.error("Defina ao menos um intervalo: km, horas ou dias.");
      return;
    }

    try {
      await mutateAsync();
      toast.success(isEditing ? "Plano atualizado!" : "Plano criado!");
      onClose();
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Erro ao salvar o plano."));
    }
  }

  return (
    <Modal
      title={isEditing ? "Editar plano preventivo" : "Novo plano preventivo"}
      open
      onClose={onClose}
    >
      <div className="space-y-2">
        {!isEditing && categoryId && (
          <div>
            <span className="text-sm text-gray-600">Aplicar a</span>

            <div className="flex gap-2 mt-1">
              <button
                type="button"
                onClick={() => setScope("asset")}
                className={cn(
                  "flex-1 text-xs font-semibold px-3 py-2 rounded-lg border transition-colors cursor-pointer",
                  scope === "asset"
                    ? "bg-[#00786f] text-white border-[#00786f]"
                    : "bg-white text-gray-600 border-gray-300",
                )}
              >
                Somente este ativo
              </button>

              <button
                type="button"
                onClick={() => setScope("category")}
                className={cn(
                  "flex-1 text-xs font-semibold px-3 py-2 rounded-lg border transition-colors cursor-pointer",
                  scope === "category"
                    ? "bg-[#00786f] text-white border-[#00786f]"
                    : "bg-white text-gray-600 border-gray-300",
                )}
              >
                Toda a categoria
                {categoryName && ` (${categoryName})`}
              </button>
            </div>
          </div>
        )}

        <Input
          name="name"
          placeholder="Nome do plano *"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />

        <Select
          placeholder="Tipo"
          value={type}
          onChange={(value) => setType(value as MaintenanceType)}
          options={maintenanceTypeOptions}
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <Input
            name="everyKm"
            type="number"
            placeholder="A cada (km)"
            value={everyKm}
            onChange={(event) => setEveryKm(event.target.value)}
          />

          <Input
            name="everyHours"
            type="number"
            placeholder="A cada (horas)"
            value={everyHours}
            onChange={(event) => setEveryHours(event.target.value)}
          />

          <Input
            name="everyDays"
            type="number"
            placeholder="A cada (dias)"
            value={everyDays}
            onChange={(event) => setEveryDays(event.target.value)}
          />
        </div>

        <p className="text-xs text-gray-500">
          Ao menos um intervalo é obrigatório. Km vale para veículos, horas para
          maquinário.
        </p>

        <Input
          name="estimatedCost"
          type="number"
          step="0.01"
          placeholder="Custo estimado"
          value={estimatedCost}
          onChange={(event) => setEstimatedCost(event.target.value)}
        />

        <FormTextarea
          name="description"
          label="Descrição (opcional)"
          placeholder="O que o plano cobre..."
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />
      </div>

      <Button
        className="w-full mt-8"
        isLoading={isLoading}
        disabled={isLoading}
        onClick={handleSubmit}
      >
        {isEditing ? "Salvar" : "Criar plano"}
      </Button>
    </Modal>
  );
}
