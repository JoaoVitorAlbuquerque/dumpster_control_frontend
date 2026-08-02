import { cn } from "../../../../app/utils/cn";
import { FUELABLE_KINDS } from "../../../../app/config/maintenanceOptions";
import type { AssetKind } from "../../../../app/entities/Asset";

export type AssetDetailTab =
  | "data"
  | "attachments"
  | "history"
  | "maintenance"
  | "fuel"
  | "expenses"
  | "costs";

const TABS: { key: AssetDetailTab; label: string }[] = [
  { key: "data", label: "Dados" },
  { key: "attachments", label: "Anexos" },
  { key: "history", label: "Histórico" },
  { key: "maintenance", label: "Manutenção" },
  { key: "fuel", label: "Combustível" },
  { key: "expenses", label: "Despesas" },
  { key: "costs", label: "Custos" },
];

interface AssetTabsProps {
  active: AssetDetailTab;
  onChange(tab: AssetDetailTab): void;
  /** Abastecimento só existe em veículo e maquinário. */
  kind?: AssetKind;
}

export function AssetTabs({ active, onChange, kind }: AssetTabsProps) {
  const tabs = TABS.filter(
    (tab) => tab.key !== "fuel" || (kind && FUELABLE_KINDS.includes(kind)),
  );

  return (
    <div className="flex items-center gap-1 border-b border-gray-200 overflow-x-auto">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          type="button"
          onClick={() => onChange(tab.key)}
          className={cn(
            "px-4 py-2 text-sm font-medium whitespace-nowrap border-b-2 -mb-px transition-colors cursor-pointer",
            active === tab.key
              ? "border-teal-600 text-teal-700"
              : "border-transparent text-gray-500 hover:text-gray-700",
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
