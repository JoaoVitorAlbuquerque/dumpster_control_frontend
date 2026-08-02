import {
  EXPENSE_CATEGORY_LABELS,
  MAINTENANCE_TYPE_LABELS,
} from "../../../../app/config/maintenanceOptions";
import { useAssetCosts } from "../../../../app/hooks/useAssetCosts";
import { Spinner } from "../../../components/Spinner";
import { StatCard } from "../../Dashboard/components/StatCard";

const currency = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export function AssetCostsTab({ assetId }: { assetId: string }) {
  const { costs, isLoading } = useAssetCosts(assetId);

  if (isLoading) {
    return (
      <div className="py-10 flex items-center justify-center">
        <Spinner className="w-6 h-6" />
      </div>
    );
  }

  if (!costs) {
    return (
      <p className="text-center text-gray-500 py-10">
        Não foi possível carregar os custos.
      </p>
    );
  }

  const { summary, fuel, meters } = costs;

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-500">
        Últimos 12 meses. Campos sem base de cálculo aparecem como “—”.
      </p>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard title="Custo total" value={currency.format(summary.total)} />
        <StatCard
          title="Manutenção"
          value={currency.format(summary.maintenance)}
          hint={`${summary.maintenanceCount} serviços`}
        />
        <StatCard title="Combustível" value={currency.format(summary.fuel)} />
        <StatCard title="Despesas" value={currency.format(summary.expenses)} />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard
          title="Disponibilidade"
          value={summary.availabilityRate}
          suffix="%"
        />
        <StatCard
          title="Horas parado"
          value={summary.downtimeHours}
          suffix="h"
          tone={summary.downtimeHours > 0 ? "warning" : "default"}
        />
        <StatCard
          title="Custo por km"
          value={
            summary.costPerDistance != null
              ? currency.format(summary.costPerDistance)
              : null
          }
        />
        <StatCard
          title="Consumo médio"
          value={fuel.avgConsumption}
          suffix={fuel.consumptionUnit ?? undefined}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <div className="bg-white rounded-xl p-4">
          <h3 className="font-bold text-gray-800 mb-3">Manutenção por tipo</h3>

          {costs.byMaintenanceType.length === 0 ? (
            <p className="text-sm text-gray-500 py-2">Nada no período.</p>
          ) : (
            <ul className="space-y-2">
              {costs.byMaintenanceType.map((item) => (
                <li
                  key={item.type}
                  className="flex items-center justify-between text-sm border border-gray-400 rounded-lg px-3 py-2"
                >
                  <span className="text-gray-700">
                    {MAINTENANCE_TYPE_LABELS[item.type]}{" "}
                    <span className="text-gray-400">({item.count})</span>
                  </span>
                  <span className="font-semibold text-gray-800">
                    {currency.format(item.cost)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="bg-white rounded-xl p-4">
          <h3 className="font-bold text-gray-800 mb-3">
            Despesas por categoria
          </h3>

          {costs.byExpenseCategory.length === 0 ? (
            <p className="text-sm text-gray-500 py-2">Nada no período.</p>
          ) : (
            <ul className="space-y-2">
              {costs.byExpenseCategory.map((item) => (
                <li
                  key={item.category}
                  className="flex items-center justify-between text-sm border border-gray-400 rounded-lg px-3 py-2"
                >
                  <span className="text-gray-700">
                    {EXPENSE_CATEGORY_LABELS[item.category]}{" "}
                    <span className="text-gray-400">({item.count})</span>
                  </span>
                  <span className="font-semibold text-gray-800">
                    {currency.format(item.amount)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="bg-white rounded-xl p-4">
        <h3 className="font-bold text-gray-800 mb-3">Combustível e medidor</h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
          <div>
            <p className="text-xs text-gray-500">Litros</p>
            <p className="text-gray-800 font-medium">{fuel.liters}</p>
          </div>

          <div>
            <p className="text-xs text-gray-500">Preço médio</p>
            <p className="text-gray-800 font-medium">
              {fuel.avgPricePerLiter != null
                ? `${currency.format(fuel.avgPricePerLiter)}/L`
                : "—"}
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-500">Leitura atual</p>
            <p className="text-gray-800 font-medium">
              {meters.current != null
                ? meters.current.toLocaleString("pt-BR")
                : "—"}
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-500">Rodado no período</p>
            <p className="text-gray-800 font-medium">
              {meters.traveledInPeriod != null
                ? meters.traveledInPeriod.toLocaleString("pt-BR")
                : "—"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
