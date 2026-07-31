import { X } from "lucide-react";
import { Select } from "../../../components/Select";
import { cn } from "../../../../app/utils/cn";
import { activityOptions } from "../../../../app/config/activityOptions";
import { workflowStateCategoryOptions } from "../../../../app/config/workflowOptions";
import type { ServiceOrderAnalyticsParams } from "../../../../app/services/serviceOrdersService/getAnalytics";

const PERIOD_PRESETS = [
  { value: "7", label: "7 dias" },
  { value: "30", label: "30 dias" },
  { value: "90", label: "90 dias" },
  { value: "all", label: "Tudo" },
];

const BUCKET_OPTIONS = [
  { value: "day", label: "Por dia" },
  { value: "week", label: "Por semana" },
  { value: "month", label: "Por mês" },
];

const PRIORITY_OPTIONS = [
  { value: "LOW", label: "Baixa" },
  { value: "HIGH", label: "Alta" },
];

const ORIGIN_OPTIONS = [
  { value: "CITIZEN", label: "Portal do cidadão" },
  { value: "STAFF", label: "Interna" },
];

interface Option {
  value: string;
  label: string;
}

interface AnalyticsFiltersProps {
  period: string;
  onPeriodChange(value: string): void;
  filters: ServiceOrderAnalyticsParams;
  onFilterChange(key: keyof ServiceOrderAnalyticsParams, value: string): void;
  onClear(): void;
  serviceOptions: Option[];
  assetCategoryOptions: Option[];
  assigneeOptions: Option[];
  activeChips: { key: string; label: string }[];
  onRemoveChip(key: string): void;
}

export function AnalyticsFilters({
  period,
  onPeriodChange,
  filters,
  onFilterChange,
  onClear,
  serviceOptions,
  assetCategoryOptions,
  assigneeOptions,
  activeChips,
  onRemoveChip,
}: AnalyticsFiltersProps) {
  return (
    <div className="bg-white rounded-xl p-4 space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        {PERIOD_PRESETS.map((preset) => (
          <button
            key={preset.value}
            type="button"
            onClick={() => onPeriodChange(preset.value)}
            className={cn(
              "text-xs font-semibold px-3 py-1.5 rounded-full border transition-colors cursor-pointer",
              period === preset.value
                ? "bg-[#00786f] text-white border-[#00786f]"
                : "bg-white text-gray-600 border-gray-300 hover:bg-gray-50",
            )}
          >
            {preset.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        <Select
          placeholder="Granularidade"
          value={filters.bucket}
          onChange={(value) => onFilterChange("bucket", value)}
          options={BUCKET_OPTIONS}
        />

        <Select
          placeholder="Serviço"
          value={filters.serviceId ?? ""}
          onChange={(value) => onFilterChange("serviceId", value)}
          options={serviceOptions}
        />

        <Select
          placeholder="Categoria de ativo"
          value={filters.assetCategoryId ?? ""}
          onChange={(value) => onFilterChange("assetCategoryId", value)}
          options={assetCategoryOptions}
        />

        <Select
          placeholder="Operador"
          value={filters.assignedToId ?? ""}
          onChange={(value) => onFilterChange("assignedToId", value)}
          options={assigneeOptions}
        />

        <Select
          placeholder="Situação"
          value={filters.stateCategory ?? ""}
          onChange={(value) => onFilterChange("stateCategory", value)}
          options={workflowStateCategoryOptions}
        />

        <Select
          placeholder="Prioridade"
          value={filters.priority ?? ""}
          onChange={(value) => onFilterChange("priority", value)}
          options={PRIORITY_OPTIONS}
        />

        <Select
          placeholder="Uso da caçamba"
          value={filters.activity ?? ""}
          onChange={(value) => onFilterChange("activity", value)}
          options={activityOptions}
        />

        <Select
          placeholder="Origem"
          value={filters.origin ?? ""}
          onChange={(value) => onFilterChange("origin", value)}
          options={ORIGIN_OPTIONS}
        />
      </div>

      {activeChips.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-gray-100">
          {activeChips.map((chip) => (
            <span
              key={chip.key}
              className="text-xs bg-teal-50 text-teal-800 border border-teal-200 rounded-full pl-3 pr-1 py-1 flex items-center gap-1"
            >
              {chip.label}

              <button
                type="button"
                onClick={() => onRemoveChip(chip.key)}
                className="cursor-pointer hover:bg-teal-100 rounded-full p-0.5"
                aria-label={`Remover filtro ${chip.label}`}
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}

          <button
            type="button"
            onClick={onClear}
            className="text-xs text-gray-500 hover:text-gray-700 cursor-pointer underline"
          >
            Limpar filtros
          </button>
        </div>
      )}
    </div>
  );
}
