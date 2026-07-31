import { cn } from "../../../../app/utils/cn";
import { Spinner } from "../../../components/Spinner";
import { AnalyticsFilters } from "./AnalyticsFilters";
import { StatCard } from "./StatCard";
import { StatusChart } from "./StatusChart";
import { VolumeChart } from "./VolumeChart";
import { RankingList } from "./RankingList";
import { SatisfactionPanel } from "./SatisfactionPanel";
import { AgingPanel } from "./AgingPanel";
import { GeoPanel } from "./GeoPanel";
import { useServiceOrdersDashboardController } from "../useServiceOrdersDashboardController";

export function ServiceOrdersDashboard() {
  const {
    analytics,
    isLoading,
    isRefreshing,
    isError,
    period,
    setPeriod,
    filters,
    handleFilterChange,
    handleClearFilters,
    handleRemoveChip,
    serviceOptions,
    assetCategoryOptions,
    assigneeOptions,
    activeChips,
    timeSeries,
    serviceRanking,
    assetCategoryRanking,
    assigneeRanking,
    activityRanking,
  } = useServiceOrdersDashboardController();

  return (
    <div className="space-y-4">
      <AnalyticsFilters
        period={period}
        onPeriodChange={setPeriod}
        filters={filters}
        onFilterChange={handleFilterChange}
        onClear={handleClearFilters}
        serviceOptions={serviceOptions}
        assetCategoryOptions={assetCategoryOptions}
        assigneeOptions={assigneeOptions}
        activeChips={activeChips}
        onRemoveChip={handleRemoveChip}
      />

      {isLoading && (
        <div className="w-full py-20 flex items-center justify-center">
          <Spinner className="w-6 h-6" />
        </div>
      )}

      {!isLoading && isError && (
        <p className="text-center text-gray-500 py-10 bg-[#f1f3f5] rounded-2xl">
          Não foi possível carregar os indicadores. Tente novamente.
        </p>
      )}

      {!isLoading && analytics && (
        <div
          className={cn("space-y-4", isRefreshing && "opacity-60 transition-opacity")}
        >
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            <StatCard title="Total" value={analytics.summary.total} />
            <StatCard title="Abertas" value={analytics.summary.open} />
            <StatCard
              title="Em andamento"
              value={analytics.summary.inProgress}
            />
            <StatCard
              title="Concluídas"
              value={analytics.summary.done}
              tone="success"
            />
            <StatCard
              title="Taxa de conclusão"
              value={analytics.summary.completionRate}
              suffix="%"
            />
            <StatCard
              title="Taxa de cancelamento"
              value={analytics.summary.cancellationRate}
              suffix="%"
              tone="danger"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <StatCard
              title="Sem operador"
              value={analytics.summary.unassigned}
              hint="OS ainda não atribuídas"
              tone={analytics.summary.unassigned > 0 ? "warning" : "default"}
            />
            <StatCard
              title="Sem ativo"
              value={analytics.summary.withoutAsset}
              hint="OS sem caçamba/veículo vinculado"
              tone={analytics.summary.withoutAsset > 0 ? "warning" : "default"}
            />
          </div>

          <VolumeChart data={timeSeries} />

          <StatusChart data={analytics.byStatus} />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
            <RankingList title="Por serviço" items={serviceRanking} />
            <RankingList
              title="Por categoria de ativo"
              items={assetCategoryRanking}
            />
            <RankingList title="Por operador" items={assigneeRanking} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
            <AgingPanel data={analytics.aging} />
            <SatisfactionPanel data={analytics.satisfaction} />
            <GeoPanel data={analytics.geo} />
          </div>

          <div>
            <h3 className="font-bold text-gray-800 mb-2">
              Tempo de atendimento
            </h3>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <StatCard
                title="Mediana até concluir"
                value={analytics.sla.medianToCompleteHours}
                suffix="h"
                hint="Número principal"
              />
              <StatCard
                title="Média até concluir"
                value={analytics.sla.avgToCompleteHours}
                suffix="h"
                hint="Sensível a OS esquecidas"
              />
              <StatCard
                title="P90 até concluir"
                value={analytics.sla.p90ToCompleteHours}
                suffix="h"
              />
              <StatCard
                title="1ª resposta (média)"
                value={analytics.sla.avgFirstResponseHours}
                suffix="h"
                hint="Até a 1ª mudança de status"
              />
            </div>
          </div>

          {activityRanking.length > 0 && (
            <RankingList title="Uso da caçamba" items={activityRanking} />
          )}
        </div>
      )}
    </div>
  );
}
