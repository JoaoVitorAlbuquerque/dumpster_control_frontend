import type { ExpenseCategoryValue } from "../entities/AssetCosts";
import type {
  MaintenanceDueStatus,
  MaintenanceStatus,
  MaintenanceType,
} from "../entities/Maintenance";

export const MAINTENANCE_TYPE_LABELS: Record<MaintenanceType, string> = {
  PREVENTIVE: "Preventiva",
  CORRECTIVE: "Corretiva",
  INSPECTION: "Inspeção",
};

export const MAINTENANCE_STATUS_LABELS: Record<MaintenanceStatus, string> = {
  SCHEDULED: "Agendada",
  IN_PROGRESS: "Em execução",
  DONE: "Concluída",
  CANCELLED: "Cancelada",
};

export const MAINTENANCE_DUE_STATUS_LABELS: Record<
  MaintenanceDueStatus,
  string
> = {
  DUE: "Vencida",
  SOON: "A vencer",
  OK: "Em dia",
};

export const EXPENSE_CATEGORY_LABELS: Record<ExpenseCategoryValue, string> = {
  LICENSING: "Licenciamento",
  INSURANCE: "Seguro",
  FINE: "Multa",
  TIRES: "Pneus",
  TAX: "Imposto",
  DEPRECIATION: "Depreciação",
  OTHER: "Outros",
};

export const maintenanceTypeOptions = Object.entries(
  MAINTENANCE_TYPE_LABELS,
).map(([value, label]) => ({ value, label }));

export const maintenanceStatusOptions = Object.entries(
  MAINTENANCE_STATUS_LABELS,
).map(([value, label]) => ({ value, label }));

export const maintenanceDueStatusOptions = Object.entries(
  MAINTENANCE_DUE_STATUS_LABELS,
).map(([value, label]) => ({ value, label }));

export const expenseCategoryOptions = Object.entries(
  EXPENSE_CATEGORY_LABELS,
).map(([value, label]) => ({ value, label }));

/** Abastecimento só existe para veículo e maquinário. */
export const FUELABLE_KINDS = ["VEHICLE", "MACHINE"];
