import { SheetIcon } from "../../../components/icons/SheetIcon";
import { Spinner } from "../../../components/Spinner";
import { Button } from "../../../components/Button";
import { Select } from "../../../components/Select";
import { cn } from "../../../../app/utils/cn";
import { activityOptions } from "../../../../app/config/activityOptions";
import { StatCard } from "../../Dashboard/components/StatCard";
import { AbuseRankingTable } from "./AbuseRankingTable";
import {
  SENSITIVITY_LEVELS,
  useServiceOrdersAbuseController,
  type SensitivityLevel,
} from "../useServiceOrdersAbuseController";
import type { AbuseDimension } from "../../../../app/entities/ServiceOrderAbuse";

const YEARS = [2023, 2024, 2025, 2026, 2027];

const ORIGIN_OPTIONS = [
  { value: "CITIZEN", label: "Portal do cidadão" },
  { value: "STAFF", label: "Interna" },
];

const DIMENSIONS: { value: AbuseDimension; label: string }[] = [
  { value: "cpf", label: "Por CPF" },
  { value: "address", label: "Por endereço" },
  { value: "contact", label: "Por telefone" },
  { value: "email", label: "Por e-mail" },
];

export function ServiceOrdersAbuse() {
  const {
    report,
    isLoading,
    isRefreshing,
    isError,
    year,
    setYear,
    sensitivity,
    setSensitivity,
    dimension,
    setDimension,
    filters,
    handleFilterChange,
    handleToggleCancelled,
    handleExport,
    isExporting,
    serviceOptions,
    assetCategoryOptions,
    items,
    threshold,
    counts,
  } = useServiceOrdersAbuseController();

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-xl p-4 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Ano</span>

            <Select
              placeholder="Ano"
              value={String(year)}
              onChange={(value) => setYear(Number(value))}
              options={YEARS.map((item) => ({
                value: String(item),
                label: String(item),
              }))}
            />
          </div>

          <Button
            type="button"
            onClick={handleExport}
            isLoading={isExporting}
            disabled={isExporting || !report}
            className="w-full sm:w-auto"
          >
            <div className="flex items-center justify-center gap-1">
              <SheetIcon />
              <span>Exportar XLSX</span>
            </div>
          </Button>
        </div>

        <div>
          <span className="text-sm text-gray-600">Sensibilidade</span>

          <div className="flex flex-wrap gap-2 mt-1">
            {(
              Object.keys(SENSITIVITY_LEVELS) as SensitivityLevel[]
            ).map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setSensitivity(level)}
                title={SENSITIVITY_LEVELS[level].hint}
                className={cn(
                  "text-xs font-semibold px-3 py-1.5 rounded-full border transition-colors cursor-pointer",
                  sensitivity === level
                    ? "bg-[#00786f] text-white border-[#00786f]"
                    : "bg-white text-gray-600 border-gray-300 hover:bg-gray-50",
                )}
              >
                {SENSITIVITY_LEVELS[level].label}
              </button>
            ))}

            {report && (
              <span className="text-xs text-gray-500 self-center">
                CPF acima de {report.thresholds.cpf} · rajada de{" "}
                {report.thresholds.burst} em {report.thresholds.burstWindowHours}h
              </span>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
          <Select
            placeholder="Serviço"
            value={filters.serviceId ?? ""}
            onChange={(value) => handleFilterChange("serviceId", value)}
            options={serviceOptions}
          />

          <Select
            placeholder="Categoria de ativo"
            value={filters.assetCategoryId ?? ""}
            onChange={(value) => handleFilterChange("assetCategoryId", value)}
            options={assetCategoryOptions}
          />

          <Select
            placeholder="Uso da caçamba"
            value={filters.activity ?? ""}
            onChange={(value) => handleFilterChange("activity", value)}
            options={activityOptions}
          />

          <Select
            placeholder="Origem"
            value={filters.origin ?? ""}
            onChange={(value) => handleFilterChange("origin", value)}
            options={ORIGIN_OPTIONS}
          />
        </div>

        <label className="flex items-center gap-2 text-sm text-gray-700">
          <input
            type="checkbox"
            className="w-4 h-4 accent-teal-600"
            checked={filters.includeCancelled ?? true}
            onChange={(event) => handleToggleCancelled(event.target.checked)}
          />
          Incluir canceladas
          <span className="text-xs text-gray-500">
            (abrir e abandonar é padrão de abuso)
          </span>
        </label>
      </div>

      {isLoading && (
        <div className="w-full py-20 flex items-center justify-center">
          <Spinner className="w-6 h-6" />
        </div>
      )}

      {!isLoading && isError && (
        <p className="text-center text-gray-500 py-10 bg-[#f1f3f5] rounded-2xl">
          Não foi possível carregar o relatório. Tente novamente.
        </p>
      )}

      {!isLoading && report && (
        <div
          className={cn(
            "space-y-4",
            isRefreshing && "opacity-60 transition-opacity",
          )}
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <StatCard title="Ordens no período" value={report.summary.totalOrders} />
            <StatCard
              title="Ordens sinalizadas"
              value={report.summary.flaggedOrders}
              hint="Sem repetição entre dimensões"
              tone={report.summary.flaggedOrders > 0 ? "danger" : "default"}
            />
            <StatCard
              title="CPFs sinalizados"
              value={report.summary.flagged.cpf}
              tone={report.summary.flagged.cpf > 0 ? "warning" : "default"}
            />
            <StatCard
              title="Endereços sinalizados"
              value={report.summary.flagged.address}
              tone={report.summary.flagged.address > 0 ? "warning" : "default"}
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {DIMENSIONS.map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() => setDimension(item.value)}
                className={cn(
                  "text-sm font-semibold px-4 py-2 rounded-lg border transition-colors cursor-pointer",
                  dimension === item.value
                    ? "bg-[#00786f] text-white border-[#00786f]"
                    : "bg-white text-gray-600 border-gray-300 hover:bg-gray-50",
                )}
              >
                {item.label}
                <span
                  className={cn(
                    "ml-2 text-xs px-1.5 py-0.5 rounded-full",
                    dimension === item.value
                      ? "bg-white/20"
                      : "bg-gray-100 text-gray-600",
                  )}
                >
                  {counts[item.value]}
                </span>
              </button>
            ))}
          </div>

          <AbuseRankingTable
            items={items}
            dimension={dimension}
            threshold={threshold}
          />
        </div>
      )}
    </div>
  );
}
