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

export type ServiceOrderEventType =
  | "CREATED"
  | "TRANSITION"
  | "ASSIGNED"
  | "SCHEDULED"
  | "COMMENT"
  | "RATED"
  | "ASSET_ASSIGNED"
  | "ASSET_RELEASED"
  | "DIVERGENCE_OPENED"
  | "DIVERGENCE_RESOLVED";

export interface ServiceOrderEvent {
  id: string;
  type: ServiceOrderEventType;
  /**
   * Só transições carregam os dois lados. Nos eventos de divergência a API
   * preenche `fromState` com a etapa atual e deixa `toState` nulo — a OS não
   * anda, então uma seta seria mentira.
   */
  fromState?: { id: string; name: string } | null;
  toState?: { id: string; name: string } | null;
  note?: string | null;
  /** Conta que executou a ação. `null` quando veio do portal do cidadão. */
  actorAccountId?: string | null;
  createdAt: string;
}

export interface ServiceOrderTimingStep {
  stateId: string;
  /** `null` se o estado foi removido do workflow depois. */
  stateName: string | null;
  category: WorkflowStateCategory | null;
  enteredAt: string;
  leftAt: string | null;
  /**
   * `null` na etapa final: a OS descansa nela para sempre, então duração não se
   * aplica. Não é zero — não renderize "0 horas".
   */
  elapsedHours: number | null;
  /** Horas travadas dentro de `elapsedHours`. Nunca subtraia uma da outra. */
  blockedHours: number;
  isCurrent: boolean;
}

export interface ServiceOrderTiming {
  steps: ServiceOrderTimingStep[];
  /** Da abertura até o estado final, ou até agora enquanto a OS corre. */
  totalHours: number | null;
  totalBlockedHours: number;
  isFinished: boolean;
}

export interface ServiceOrderDivergence {
  id: string;
  reason: string;
  resolution?: string | null;
  isOpen: boolean;
  /** Até a resolução, ou até agora se ainda estiver aberta. */
  durationHours: number;
  openedBy?: { id: string; name: string } | null;
  resolvedBy?: { id: string; name: string } | null;
  /** A etapa em que foi aberta. Só vem no detalhe da OS. */
  state?: { id: string; name: string } | null;
  createdAt: string;
  resolvedAt?: string | null;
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
  /** Só no detalhe: a listagem não carrega os eventos de cada OS. */
  timing?: ServiceOrderTiming;
  divergences?: ServiceOrderDivergence[];
  /** Só na listagem: sinaliza OS travada sem carregar as divergências. */
  hasOpenDivergence?: boolean;
}
