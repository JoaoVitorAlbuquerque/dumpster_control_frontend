import { useMemo, useState } from "react";
import { SquarePen, Trash2 } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { maintenancePlansService } from "../../../../app/services/maintenancePlansService";
import { useMaintenancePlans } from "../../../../app/hooks/useMaintenancePlans";
import { useAssets } from "../../../../app/hooks/useAssets";
import { useAssetCategories } from "../../../../app/hooks/useAssetCategories";
import { MAINTENANCE_TYPE_LABELS } from "../../../../app/config/maintenanceOptions";
import { getApiErrorMessage } from "../../../../app/utils/getApiErrorMessage";
import type { MaintenancePlan } from "../../../../app/entities/Maintenance";
import { Button } from "../../../components/Button";
import { Select } from "../../../components/Select";
import { Spinner } from "../../../components/Spinner";
import { MaintenancePlanFormModal } from "../../../components/MaintenancePlanFormModal";

const PAGE_SIZE = 10;

const currency = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export function MaintenancePlansList() {
  const [assetId, setAssetId] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [page, setPage] = useState(1);
  const [editing, setEditing] = useState<MaintenancePlan | null>(null);

  const { plans, isLoading } = useMaintenancePlans({
    assetId: assetId || undefined,
    categoryId: categoryId || undefined,
  });

  const { assets } = useAssets({}, 1, 200);
  const { categories } = useAssetCategories();
  const queryClient = useQueryClient();

  const assetById = useMemo(
    () => new Map(assets.map((asset) => [asset.id, asset])),
    [assets],
  );
  const categoryById = useMemo(
    () => new Map(categories.map((category) => [category.id, category])),
    [categories],
  );

  // `GET /maintenance-plans` devolve a lista inteira: a paginação é no cliente.
  const totalPages = Math.max(1, Math.ceil(plans.length / PAGE_SIZE));
  const visible = plans.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const { mutateAsync: removePlan } = useMutation({
    mutationFn: async (id: string) => maintenancePlansService.remove(id),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["maintenance-plans"] }),
  });

  async function handleRemove(id: string) {
    try {
      await removePlan(id);
      toast.success("Plano desativado.");
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Erro ao desativar o plano."));
    }
  }

  function handleFilter(setter: (value: string) => void, value: string) {
    setPage(1);
    setter(value);
  }

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-md px-4 py-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
        <Select
          placeholder="Ativo"
          value={assetId}
          onChange={(value) => handleFilter(setAssetId, value)}
          options={assets.map((asset) => ({
            value: asset.id,
            label: `${asset.code} — ${asset.name}`,
          }))}
        />

        <Select
          placeholder="Categoria"
          value={categoryId}
          onChange={(value) => handleFilter(setCategoryId, value)}
          options={categories.map((category) => ({
            value: category.id,
            label: category.name,
          }))}
        />
      </div>

      <div className="bg-[#f1f3f5] rounded-2xl w-full px-4 pb-4 pt-3 space-y-3">
        {isLoading && (
          <div className="w-full py-10 flex items-center justify-center">
            <Spinner className="w-6 h-6" />
          </div>
        )}

        {!isLoading && plans.length === 0 && (
          <p className="text-center text-gray-500 py-10">
            Nenhum plano cadastrado. Crie um pela aba Manutenção no detalhe do
            ativo.
          </p>
        )}

        {visible.map((plan) => {
          const asset = plan.assetId ? assetById.get(plan.assetId) : undefined;
          const category = plan.categoryId
            ? categoryById.get(plan.categoryId)
            : undefined;

          return (
            <div
              key={plan.id}
              className="bg-white rounded-xl p-4 shadow-sm flex items-start justify-between gap-3"
            >
              <div className="min-w-0">
                <p className="font-semibold text-gray-800">{plan.name}</p>

                <p className="text-sm text-gray-500">
                  {MAINTENANCE_TYPE_LABELS[plan.type]} ·{" "}
                  {asset
                    ? `${asset.code} — ${asset.name}`
                    : category
                      ? `Categoria: ${category.name}`
                      : "Escopo não identificado"}
                </p>

                <p className="text-xs text-gray-600 mt-1">
                  {[
                    plan.everyKm && `a cada ${plan.everyKm} km`,
                    plan.everyHours && `a cada ${plan.everyHours} h`,
                    plan.everyDays && `a cada ${plan.everyDays} dias`,
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                  {plan.estimatedCost != null &&
                    ` · ${currency.format(plan.estimatedCost)}`}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setEditing(plan)}
                  className="cursor-pointer text-[#00786f]"
                  title="Editar plano"
                >
                  <SquarePen className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => handleRemove(plan.id)}
                  className="cursor-pointer text-[#c92a2a]"
                  title="Desativar plano"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}

        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-3 pt-2">
            <Button
              type="button"
              variant="ghost"
              disabled={page <= 1}
              onClick={() => setPage(page - 1)}
            >
              Anterior
            </Button>

            <span className="text-sm text-gray-600">
              {page} de {totalPages}
            </span>

            <Button
              type="button"
              variant="ghost"
              disabled={page >= totalPages}
              onClick={() => setPage(page + 1)}
            >
              Próxima
            </Button>
          </div>
        )}
      </div>

      {editing && (
        <MaintenancePlanFormModal
          key={editing.id}
          plan={editing}
          onClose={() => setEditing(null)}
        />
      )}
    </div>
  );
}
