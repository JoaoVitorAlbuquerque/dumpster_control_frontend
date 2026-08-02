import { useState } from "react";
import { PlusIcon, SquarePen, Trash2 } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { maintenancePlansService } from "../../../../app/services/maintenancePlansService";
import { useMaintenances } from "../../../../app/hooks/useMaintenances";
import { useMaintenancePlans } from "../../../../app/hooks/useMaintenancePlans";
import {
  MAINTENANCE_STATUS_LABELS,
  MAINTENANCE_TYPE_LABELS,
} from "../../../../app/config/maintenanceOptions";
import { getApiErrorMessage } from "../../../../app/utils/getApiErrorMessage";
import { formatDate } from "../../../../app/utils/formatDate";
import { cn } from "../../../../app/utils/cn";
import type { Asset } from "../../../../app/entities/Asset";
import type {
  MaintenancePlan,
  MaintenanceStatus,
} from "../../../../app/entities/Maintenance";
import { Button } from "../../../components/Button";
import { Spinner } from "../../../components/Spinner";
import { MaintenanceFormModal } from "../../../components/MaintenanceFormModal";
import { MaintenancePlanFormModal } from "../../../components/MaintenancePlanFormModal";

const STATUS_CLASS: Record<MaintenanceStatus, string> = {
  SCHEDULED: "bg-slate-100 text-slate-700",
  IN_PROGRESS: "bg-amber-100 text-amber-800",
  DONE: "bg-green-100 text-green-700",
  CANCELLED: "bg-red-100 text-red-700",
};

const currency = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export function AssetMaintenanceTab({ asset }: { asset: Asset }) {
  const [isMaintenanceOpen, setIsMaintenanceOpen] = useState(false);
  const [isPlanOpen, setIsPlanOpen] = useState(false);
  const [editingPlan, setEditingPlan] = useState<MaintenancePlan | null>(null);

  const { maintenances, isLoading } = useMaintenances({
    assetId: asset.id,
    page: 1,
    limit: 50,
  });

  const { plans, isLoading: isLoadingPlans } = useMaintenancePlans({
    assetId: asset.id,
  });

  const queryClient = useQueryClient();

  const { mutateAsync: removePlan } = useMutation({
    mutationFn: async (id: string) => maintenancePlansService.remove(id),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["maintenance-plans"] }),
  });

  async function handleRemovePlan(id: string) {
    try {
      await removePlan(id);
      toast.success("Plano desativado.");
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Erro ao desativar o plano."));
    }
  }

  const assetLabel = `${asset.code} — ${asset.name}`;

  return (
    <div className="space-y-6">
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <h3 className="font-bold text-gray-800">Manutenções</h3>

          <Button type="button" onClick={() => setIsMaintenanceOpen(true)}>
            <div className="flex items-center gap-1">
              <PlusIcon className="w-4 h-4" />
              <span>Nova manutenção</span>
            </div>
          </Button>
        </div>

        {isLoading && (
          <div className="py-6 flex items-center justify-center">
            <Spinner className="w-5 h-5" />
          </div>
        )}

        {!isLoading && maintenances.length === 0 && (
          <p className="text-center text-gray-500 py-6">
            Nenhuma manutenção registrada para este ativo.
          </p>
        )}

        <div className="space-y-2">
          {maintenances.map((item) => (
            <div key={item.id} className="bg-white rounded-xl p-4 shadow-sm">
              <div className="flex items-start justify-between gap-2 flex-wrap">
                <div className="min-w-0">
                  <p className="font-semibold text-gray-800">{item.title}</p>
                  <p className="text-sm text-gray-500">
                    {MAINTENANCE_TYPE_LABELS[item.type]}
                    {item.scheduledFor &&
                      ` · prevista ${formatDate(new Date(item.scheduledFor))}`}
                    {item.totalCost != null &&
                      ` · ${currency.format(item.totalCost)}`}
                  </p>
                </div>

                <span
                  className={cn(
                    "text-xs font-semibold px-3 py-1 rounded-full",
                    STATUS_CLASS[item.status],
                  )}
                >
                  {MAINTENANCE_STATUS_LABELS[item.status]}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3 pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div>
            <h3 className="font-bold text-gray-800">Planos preventivos</h3>
            <p className="text-sm text-gray-500">
              Planos deste ativo. Os de categoria aparecem na tela de
              preventivas.
            </p>
          </div>

          <Button type="button" onClick={() => setIsPlanOpen(true)}>
            <div className="flex items-center gap-1">
              <PlusIcon className="w-4 h-4" />
              <span>Novo plano</span>
            </div>
          </Button>
        </div>

        {isLoadingPlans && (
          <div className="py-6 flex items-center justify-center">
            <Spinner className="w-5 h-5" />
          </div>
        )}

        {!isLoadingPlans && plans.length === 0 && (
          <p className="text-center text-gray-500 py-6">
            Nenhum plano preventivo para este ativo.
          </p>
        )}

        <div className="space-y-2">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className="bg-white rounded-xl p-4 shadow-sm flex items-start justify-between gap-3"
            >
              <div className="min-w-0">
                <p className="font-semibold text-gray-800">{plan.name}</p>
                <p className="text-sm text-gray-500">
                  {MAINTENANCE_TYPE_LABELS[plan.type]}
                  {plan.everyKm && ` · a cada ${plan.everyKm} km`}
                  {plan.everyHours && ` · a cada ${plan.everyHours} h`}
                  {plan.everyDays && ` · a cada ${plan.everyDays} dias`}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setEditingPlan(plan)}
                  className="cursor-pointer text-[#00786f]"
                  title="Editar plano"
                >
                  <SquarePen className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => handleRemovePlan(plan.id)}
                  className="cursor-pointer text-[#c92a2a]"
                  title="Desativar plano"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {isMaintenanceOpen && (
        <MaintenanceFormModal
          assetId={asset.id}
          assetLabel={assetLabel}
          onClose={() => setIsMaintenanceOpen(false)}
        />
      )}

      {isPlanOpen && (
        <MaintenancePlanFormModal
          assetId={asset.id}
          categoryId={asset.categoryId ?? undefined}
          categoryName={asset.category?.name}
          onClose={() => setIsPlanOpen(false)}
        />
      )}

      {editingPlan && (
        <MaintenancePlanFormModal
          key={editingPlan.id}
          plan={editingPlan}
          onClose={() => setEditingPlan(null)}
        />
      )}
    </div>
  );
}
