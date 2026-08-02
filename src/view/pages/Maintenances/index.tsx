import { PlayIcon, PlusIcon, XCircle, CheckCircle2 } from "lucide-react";
import { Button } from "../../components/Button";
import { Select } from "../../components/Select";
import { Spinner } from "../../components/Spinner";
import { cn } from "../../../app/utils/cn";
import { formatDate } from "../../../app/utils/formatDate";
import {
  MAINTENANCE_STATUS_LABELS,
  MAINTENANCE_TYPE_LABELS,
  maintenanceStatusOptions,
  maintenanceTypeOptions,
} from "../../../app/config/maintenanceOptions";
import type { MaintenanceStatus } from "../../../app/entities/Maintenance";
import { MaintenanceFormModal } from "./components/MaintenanceFormModal";
import { FinishMaintenanceModal } from "./components/FinishMaintenanceModal";
import { CancelMaintenanceModal } from "./components/CancelMaintenanceModal";
import { useMaintenancesPageController } from "./useMaintenancesPageController";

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

export function MaintenancesPage() {
  const {
    maintenances,
    isLoading,
    page,
    setPage,
    totalPages,
    filters,
    handleFilterChange,
    assetOptions,
    isFormOpen,
    openForm,
    closeForm,
    handleStart,
    isStarting,
    finishing,
    setFinishing,
    cancelling,
    setCancelling,
  } = useMaintenancesPageController();

  return (
    <div>
      <div className="mb-4 bg-white flex flex-col sm:flex-row sm:items-center justify-between rounded-md px-4 py-3 gap-3">
        <h1 className="text-lg font-semibold text-gray-800">Manutenções</h1>

        <Button type="button" onClick={openForm} className="w-full sm:w-auto">
          <div className="flex items-center justify-center gap-1">
            <PlusIcon className="w-4 h-4" />
            <span>Nova manutenção</span>
          </div>
        </Button>
      </div>

      <div className="mb-4 bg-white rounded-md px-4 py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
        <Select
          placeholder="Ativo"
          value={filters.assetId ?? ""}
          onChange={(value) => handleFilterChange("assetId", value)}
          options={assetOptions}
        />

        <Select
          placeholder="Tipo"
          value={filters.type ?? ""}
          onChange={(value) => handleFilterChange("type", value)}
          options={maintenanceTypeOptions}
        />

        <Select
          placeholder="Status"
          value={filters.status ?? ""}
          onChange={(value) => handleFilterChange("status", value)}
          options={maintenanceStatusOptions}
        />
      </div>

      <div className="bg-[#f1f3f5] rounded-2xl w-full px-4 pb-4 pt-3 space-y-3">
        {isLoading && (
          <div className="w-full py-10 flex items-center justify-center">
            <Spinner className="w-6 h-6" />
          </div>
        )}

        {!isLoading && maintenances.length === 0 && (
          <p className="text-center text-gray-500 py-10">
            Nenhuma manutenção encontrada.
          </p>
        )}

        {maintenances.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl p-4 shadow-sm space-y-2"
          >
            <div className="flex items-start justify-between gap-2 flex-wrap">
              <div className="min-w-0">
                <p className="font-semibold text-gray-800">{item.title}</p>
                <p className="text-sm text-gray-500">
                  {item.asset.code} — {item.asset.name} ·{" "}
                  {MAINTENANCE_TYPE_LABELS[item.type]}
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

            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-600">
              {item.scheduledFor && (
                <span>
                  Prevista: {formatDate(new Date(item.scheduledFor))}
                </span>
              )}
              {item.startedAt && (
                <span>Início: {formatDate(new Date(item.startedAt))}</span>
              )}
              {item.finishedAt && (
                <span>Fim: {formatDate(new Date(item.finishedAt))}</span>
              )}
              {item.totalCost != null && (
                <span className="font-semibold text-gray-800">
                  {currency.format(item.totalCost)}
                </span>
              )}
              {item.downtimeHours != null && (
                <span>Parado: {item.downtimeHours}h</span>
              )}
            </div>

            {item.cancelReason && (
              <p className="text-xs text-red-700">
                Cancelada: {item.cancelReason}
              </p>
            )}

            {(item.status === "SCHEDULED" || item.status === "IN_PROGRESS") && (
              <div className="flex items-center gap-4 pt-2 border-t border-gray-100 flex-wrap">
                {item.status === "SCHEDULED" && (
                  <button
                    type="button"
                    onClick={() => handleStart(item)}
                    disabled={isStarting}
                    className="cursor-pointer flex items-center gap-1 text-[#00786f] text-sm disabled:opacity-50"
                  >
                    <PlayIcon className="w-4 h-4" /> Iniciar
                  </button>
                )}

                {item.status === "IN_PROGRESS" && (
                  <button
                    type="button"
                    onClick={() => setFinishing(item)}
                    className="cursor-pointer flex items-center gap-1 text-green-700 text-sm"
                  >
                    <CheckCircle2 className="w-4 h-4" /> Finalizar
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setCancelling(item)}
                  className="cursor-pointer flex items-center gap-1 text-[#c92a2a] text-sm"
                >
                  <XCircle className="w-4 h-4" /> Cancelar
                </button>
              </div>
            )}
          </div>
        ))}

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

      {isFormOpen && (
        <MaintenanceFormModal assetOptions={assetOptions} onClose={closeForm} />
      )}

      {finishing && (
        <FinishMaintenanceModal
          maintenance={finishing}
          onClose={() => setFinishing(null)}
        />
      )}

      {cancelling && (
        <CancelMaintenanceModal
          maintenance={cancelling}
          onClose={() => setCancelling(null)}
        />
      )}
    </div>
  );
}
