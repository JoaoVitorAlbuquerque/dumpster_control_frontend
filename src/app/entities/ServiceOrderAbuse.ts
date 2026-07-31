import type { Activity } from "../config/activityOptions";
import type { ServiceOrderOrigin } from "./ServiceOrderAnalytics";
import type { WorkflowStateCategory } from "./Workflow";

/**
 * `VOLUME` = passou do limite do período.
 * `BURST` = abriu N OS ou mais dentro da janela, mesmo sem atingir o total.
 */
export type AbuseReason = "VOLUME" | "BURST";

/** As quatro dimensões analisadas têm exatamente a mesma forma de ranking. */
export type AbuseDimension = "cpf" | "address" | "contact" | "email";

export interface AbuseOrderSummary {
  id: string;
  protocol: string;
  createdAt: string;
  requesterName: string;
  requesterCpf: string | null;
  requesterContact: string | null;
  requesterEmail: string | null;
  address: string | null;
  service: string | null;
  status: string | null;
  statusCategory: WorkflowStateCategory | null;
  activity: Activity | null;
  insideCity: boolean | null;
  origin: ServiceOrderOrigin;
}

export interface AbuseRankingItem {
  /** Valor normalizado que agrupa (só dígitos em CPF/telefone, minúsculo no resto). */
  key: string;
  /** O valor como o solicitante digitou — é este que vai para a tela. */
  label: string;
  total: number;
  cancelled: number;
  cancellationRate: number | null;
  /** O sinal cruzado: a coluna da própria dimensão é sempre 1, não exiba. */
  distinct: {
    cpfs: number;
    addresses: number;
    contacts: number;
    emails: number;
    services: number;
  };
  /** Maior número de OS dentro de `burstWindowHours`. */
  maxInWindow: number;
  firstAt: string;
  lastAt: string;
  reasons: AbuseReason[];
  /** Detalhamento já vem junto: a linha expande sem nova chamada. */
  orders: AbuseOrderSummary[];
}

export interface ServiceOrderAbuseReport {
  period: { startDate: string; endDate: string; year: number | null };
  thresholds: {
    cpf: number;
    address: number;
    contact: number;
    email: number;
    burst: number;
    burstWindowHours: number;
  };
  summary: {
    totalOrders: number;
    /** União sem repetição: a mesma OS pode ser sinalizada em várias dimensões. */
    flaggedOrders: number;
    flagged: { cpf: number; address: number; contact: number; email: number };
  };
  rankingCpf: AbuseRankingItem[];
  rankingAddress: AbuseRankingItem[];
  rankingContact: AbuseRankingItem[];
  rankingEmail: AbuseRankingItem[];
}
