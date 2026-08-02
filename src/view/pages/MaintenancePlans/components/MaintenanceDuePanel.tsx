import { useState } from "react";
import { AlertTriangle, Wrench } from "lucide-react";
import { Link } from "react-router-dom";
import { Select } from "../../components/Select";
import { Spinner } from "../../components/Spinner";
import { cn } from "../../../app/utils/cn";
import { formatDate } from "../../../app/utils/formatDate";
import { useMaintenanceDue } from "../../../app/hooks/useMaintenancePlans";
import { useAssetCategories } from "../../../app/hooks/useAssetCategories";
import {
  MAINTENANCE_DUE_STATUS_LABELS,
  MAINTENANCE_TYPE_LABELS,
  maintenanceDueStatusOptions,
} from "../../../app/config/maintenanceOptions";
import {
  ASSET_KIND_LABELS,
  assetKindOptions,
} from "../../../app/config/assetOptions";
import type {
  MaintenanceDueItem,
  MaintenanceDueStatus,
} from "../../../app/entities/Maintenance";
import type { AssetKind } from "../../../app/entities/Asset";

const STATUS_CLASS: Record<MaintenanceDueStatus, string> = {
  DUE: "bg-red-100 text-red-800",
  SOON: "bg-amber-100 text-amber-800",
  OK: "bg-green-100 text-green-700",
};

/** Negativo significa que passou do ponto — o texto muda, não só o sinal. */
function remainingLabel(value: number | null, unit: string) {
  if (value === null) return null;

  return value < 0
    ? `${Math.abs(value)} ${unit} além do previsto`
    : `faltam ${value} ${unit}`;
}

export function MaintenancePlansPage() {
  const [status, setStatus] = useState("");
  const [kind, setKind] = useState("");
  const [categoryId, setCategoryId] = useState("");

  const { categories } = useAssetCategories();
  const { due, isLoading } = useMaintenanceDue({
    status: (status || undefined) as MaintenanceDueStatus | undefined,
    kind: (kind || undefined) as AssetKind | undefined,
    categoryId: categoryId || undefined,
  });

  return (
    <div>
      <div className="mb-4 bg-white rounded-md px-4 py-3">
        <h1 className="text-lg font-semibold text-gray-800">
          Manutenções preventivas
        </h1>
        <p className="text-sm text-gray-500">
          O que está vencido, a vencer e em dia — ordenado do mais atrasado.
        </p>
      </div>

      <div className="mb-4 bg-white rounded-md px-4 py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
        <Select
          placeholder="Situação"
          value={status}
          onChange={setStatus}
          options={maintenanceDueStatusOptions}
        />

        <Select
          placeholder="Tipo de ativo"
          value={kind}
          onChange={setKind}
          options={assetKindOptions}
        />

        <Select
          placeholder="Categoria"
          value={categoryId}
          onChange={setCategoryId}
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

        {!isLoading && due.length === 0 && (
          <p className="text-center text-gray-500 py-10">
            Nenhum plano preventivo encontrado.
          </p>
        )}

        {due.map((item) => (
          <DueCard key={`${item.planId}-${item.asset.id}`} item={item} />
        ))}
      </div>
    </div>
  );
}

function DueCard({ item }: { item: MaintenanceDueItem }) {
  const remaining = [
    remainingLabel(item.kmRemaining, "km"),
    remainingLabel(item.hoursRemaining, "h"),
    remainingLabel(item.daysRemaining, "dias"),
  ].filter(Boolean);

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm space-y-2">
      <div className="flex items-start justify-between gap-2 flex-wrap">
        <div className="min-w-0">
          <p className="font-semibold text-gray-800">{item.planName}</p>
          <p className="text-sm text-gray-500">
            <Link
              to={`/assets/${item.asset.id}`}
              className="text-[#00786f] hover:underline"
            >
              {item.asset.code} — {item.asset.name}
            </Link>{" "}
            · {ASSET_KIND_LABELS[item.asset.kind]} ·{" "}
            {MAINTENANCE_TYPE_LABELS[item.type]}
          </p>
        </div>

        <span
          className={cn(
            "text-xs font-semibold px-3 py-1 rounded-full",
            STATUS_CLASS[item.status],
          )}
        >
          {MAINTENANCE_DUE_STATUS_LABELS[item.status]}
        </span>
      </div>

      {remaining.length > 0 && (
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-600">
          {remaining.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>
      )}

      {/*
        Nunca feito: a contagem parte da vida inteira do ativo, então uma frota
        preexistente aparece como vencida na primeira vez. É a resposta correta.
      */}
      {item.basedOn === "NEVER_SERVICED" ? (
        <p className="flex items-start gap-2 text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
          <AlertTriangle className="w-3.5 h-3.5 mt-0.5 shrink-0" />
          <span>
            Nunca registrado para este ativo — a contagem parte da vida inteira
            dele. Registre a primeira manutenção e o ciclo passa a contar dali.
          </span>
        </p>
      ) : (
        item.lastMaintenanceAt && (
          <p className="text-xs text-gray-500">
            Último serviço em {formatDate(new Date(item.lastMaintenanceAt))}
          </p>
        )
      )}

      <div className="flex items-center justify-between gap-2 pt-2 border-t border-gray-100 flex-wrap">
        {item.estimatedCost != null && (
          <span className="text-xs text-gray-600">
            Custo estimado:{" "}
            {new Intl.NumberFormat("pt-BR", {
              style: "currency",
              currency: "BRL",
            }).format(item.estimatedCost)}
          </span>
        )}

        <Link
          to="/maintenances"
          className="flex items-center gap-1 text-sm text-[#00786f] font-semibold"
        >
          <Wrench className="w-4 h-4" />
          Abrir manutenção
        </Link>
      </div>
    </div>
  );
}
