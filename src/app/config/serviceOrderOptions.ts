import type { ServiceOrderEventType } from "../entities/ServiceOrder";

/**
 * Rótulo de cada evento da timeline. Só `CREATED`/`TRANSITION` mudam a etapa —
 * os demais são anotações no histórico e não têm seta de estado.
 */
export const SERVICE_ORDER_EVENT_LABELS: Record<ServiceOrderEventType, string> =
  {
    CREATED: "OS aberta",
    TRANSITION: "Mudança de status",
    ASSIGNED: "Atribuída",
    SCHEDULED: "Agendada",
    COMMENT: "Comentário",
    RATED: "Avaliada pelo solicitante",
    ASSET_ASSIGNED: "Ativo atribuído",
    ASSET_RELEASED: "Ativo liberado",
    DIVERGENCE_OPENED: "Divergência aberta",
    DIVERGENCE_RESOLVED: "Divergência resolvida",
  };

/** Estes carregam estado de origem e destino; os outros não. */
export const STATE_CHANGING_EVENTS: ServiceOrderEventType[] = [
  "CREATED",
  "TRANSITION",
];
