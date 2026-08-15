import type { Activity } from "../config/activityOptions";
import type { AssetKind, AssetStatus } from "./Asset";
import type { GeocodeFields } from "./Geocode";
import type { WorkflowStateCategory } from "./Workflow";

/** Ativo que atende a OS, como devolvido em findAll/findOne/map. */
export interface ServiceOrderAsset {
  id: string;
  code: string;
  name: string;
  kind: AssetKind;
  status: AssetStatus;
}

export type ServiceOrderPriority = "LOW" | "HIGH";

export interface ServiceOrderStateSummary {
  id: string;
  name: string;
  category: WorkflowStateCategory;
  isInitial?: boolean;
  isFinal?: boolean;
  order: number;
}

export interface ServiceOrderEvent {
  id: string;
  fromState?: { id: string; name: string };
  toState: { id: string; name: string };
  note?: string;
  /** Conta que executou a ação. `null` quando veio do portal do cidadão. */
  actorAccountId?: string | null;
  createdAt: string;
}

export interface ServiceOrder extends GeocodeFields {
  id: string;
  service: { id: string; name: string };
  requesterName: string;
  requesterContact?: string;
  requesterCpf?: string;
  requesterEmail?: string;
  /** O que o usuário digitou (preservado). */
  address?: string;
  /** Uso da caçamba. `null` em serviços que não são de caçamba. */
  activity?: Activity | null;
  priority?: ServiceOrderPriority;
  protocol?: string;
  description?: string;
  assignedTo?: { id: string; name: string };
  /**
   * Permanece preenchido depois que a OS finaliza — é o histórico de qual ativo
   * atendeu. O ativo em si volta a `AVAILABLE`, o que é esperado.
   */
  assetId?: string | null;
  asset?: ServiceOrderAsset | null;
  currentState: ServiceOrderStateSummary;
  completedAt?: string;
  createdAt: string;
  updatedAt: string;
  events?: ServiceOrderEvent[];
}
