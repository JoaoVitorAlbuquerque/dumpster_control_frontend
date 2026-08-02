import type { AssetKind } from "./Asset";

export type MaintenanceType = "PREVENTIVE" | "CORRECTIVE" | "INSPECTION";

/** `SCHEDULED → IN_PROGRESS → DONE`, ou `CANCELLED` antes de concluir. */
export type MaintenanceStatus =
  | "SCHEDULED"
  | "IN_PROGRESS"
  | "DONE"
  | "CANCELLED";

export interface MaintenanceAssetSummary {
  id: string;
  code: string;
  name: string;
  kind: AssetKind;
}

export interface Maintenance {
  id: string;
  asset: MaintenanceAssetSummary;
  type: MaintenanceType;
  status: MaintenanceStatus;
  title: string;
  description?: string | null;
  scheduledFor?: string | null;
  startedAt?: string | null;
  finishedAt?: string | null;
  supplier?: string | null;
  invoiceNumber?: string | null;
  partsCost?: number | null;
  laborCost?: number | null;
  /** Peças + mão de obra, calculado no servidor. */
  totalCost?: number | null;
  /** Indisponibilidade, calculada no servidor. */
  downtimeHours?: number | null;
  meterReading?: number | null;
  planId?: string | null;
  serviceOrderId?: string | null;
  cancelReason?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface MaintenancePlan {
  id: string;
  name: string;
  /** Um plano aponta para um ativo **ou** uma categoria, nunca os dois. */
  assetId?: string | null;
  categoryId?: string | null;
  type: MaintenanceType;
  everyKm?: number | null;
  everyHours?: number | null;
  everyDays?: number | null;
  estimatedCost?: number | null;
  description?: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

/** `DUE` = vencido, `SOON` = últimos 10% do intervalo, `OK` = em dia. */
export type MaintenanceDueStatus = "DUE" | "SOON" | "OK";

/**
 * `LAST_MAINTENANCE` conta desde o último serviço concluído.
 * `NEVER_SERVICED` conta a vida inteira do ativo — uma frota preexistente
 * aparece como `DUE` na primeira vez, e essa é a resposta correta.
 */
export type MaintenanceDueBasis = "LAST_MAINTENANCE" | "NEVER_SERVICED";

export interface MaintenanceDueItem {
  planId: string;
  planName: string;
  type: MaintenanceType;
  asset: MaintenanceAssetSummary;
  status: MaintenanceDueStatus;
  basedOn: MaintenanceDueBasis;
  lastMaintenanceAt: string | null;
  /** Negativo = passou do ponto. `null` = não se aplica ao tipo do ativo. */
  kmRemaining: number | null;
  hoursRemaining: number | null;
  daysRemaining: number | null;
  estimatedCost: number | null;
}
