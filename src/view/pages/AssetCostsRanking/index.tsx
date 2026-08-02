import { useState } from "react";
import { Link } from "react-router-dom";
import { Select } from "../../components/Select";
import { Spinner } from "../../components/Spinner";
import { cn } from "../../../app/utils/cn";
import { useAssetCostsRanking } from "../../../app/hooks/useAssetCosts";
import { useAssetCategories } from "../../../app/hooks/useAssetCategories";
import {
  ASSET_KIND_LABELS,
  assetKindOptions,
} from "../../../app/config/assetOptions";
import type { AssetKind } from "../../../app/entities/Asset";

const currency = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export function AssetCostsRankingPage() {
  const [kind, setKind] = useState("");
  const [categoryId, setCategoryId] = useState("");

  const { categories } = useAssetCategories();
  const { ranking, isLoading } = useAssetCostsRanking({
    kind: (kind || undefined) as AssetKind | undefined,
    categoryId: categoryId || undefined,
  });

  const max = Math.max(...ranking.map((item) => item.total), 1);

  return (
    <div>
      <div className="mb-4 bg-white rounded-md px-4 py-3">
        <h1 className="text-lg font-semibold text-gray-800">
          Custo por ativo
        </h1>
        <p className="text-sm text-gray-500">
          Últimos 12 meses. Alta proporção de corretivas indica ativo falhando,
          não só envelhecendo.
        </p>
      </div>

      <div className="mb-4 bg-white rounded-md px-4 py-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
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

        {!isLoading && ranking.length === 0 && (
          <p className="text-center text-gray-500 py-10">
            Nenhum custo lançado no período.
          </p>
        )}

        {ranking.map((item) => (
          <div
            key={item.asset.id}
            className="bg-white rounded-xl p-4 shadow-sm space-y-2"
          >
            <div className="flex items-start justify-between gap-2 flex-wrap">
              <div className="min-w-0">
                <Link
                  to={`/assets/${item.asset.id}`}
                  className="font-semibold text-[#00786f] hover:underline"
                >
                  {item.asset.code} — {item.asset.name}
                </Link>
                <p className="text-sm text-gray-500">
                  {ASSET_KIND_LABELS[item.asset.kind]}
                  {item.asset.category?.name && ` · ${item.asset.category.name}`}
                </p>
              </div>

              <span className="text-lg font-bold text-gray-800">
                {currency.format(item.total)}
              </span>
            </div>

            <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden flex">
              <div
                className="h-full bg-red-500"
                style={{ width: `${(item.maintenance / max) * 100}%` }}
                title={`Manutenção: ${currency.format(item.maintenance)}`}
              />
              <div
                className="h-full bg-amber-500"
                style={{ width: `${(item.fuel / max) * 100}%` }}
                title={`Combustível: ${currency.format(item.fuel)}`}
              />
              <div
                className="h-full bg-slate-400"
                style={{ width: `${(item.expenses / max) * 100}%` }}
                title={`Despesas: ${currency.format(item.expenses)}`}
              />
            </div>

            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-600">
              <span>Manutenção: {currency.format(item.maintenance)}</span>
              <span>Combustível: {currency.format(item.fuel)}</span>
              <span>Despesas: {currency.format(item.expenses)}</span>
              <span>Parado: {item.downtimeHours}h</span>

              <span>
                Corretivas: {item.correctiveCount}/{item.maintenanceCount}
                {item.correctiveRatio != null && (
                  <strong
                    className={cn(
                      "ml-1",
                      item.correctiveRatio >= 70
                        ? "text-red-600"
                        : "text-gray-800",
                    )}
                  >
                    ({item.correctiveRatio}%)
                  </strong>
                )}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
