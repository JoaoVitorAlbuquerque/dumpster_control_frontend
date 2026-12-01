import { useMemo } from "react";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
import type {
  ServiceOrderEvent,
  ServiceOrderTiming,
  ServiceOrderTimingStep,
} from "../../../../app/entities/ServiceOrder";
import { useActorNames } from "../../../../app/hooks/useActorNames";
import { formatDate } from "../../../../app/utils/formatDate";
import { formatHours, formatHoursShort } from "../../../../app/utils/formatHours";
import {
  SERVICE_ORDER_EVENT_LABELS,
  STATE_CHANGING_EVENTS,
} from "../../../../app/config/serviceOrderOptions";

interface ServiceOrderTimelineProps {
  events: ServiceOrderEvent[];
  timing?: ServiceOrderTiming;
}

/**
 * `timing.steps` é montado a partir dos mesmos eventos de mudança de estado, na
 * mesma ordem cronológica — então casá-los por posição é exato, inclusive quando
 * a OS passa duas vezes pela mesma etapa (casar por `stateId` seria ambíguo).
 */
function useStepsByEventId(
  events: ServiceOrderEvent[],
  timing?: ServiceOrderTiming,
) {
  return useMemo(() => {
    const map = new Map<string, ServiceOrderTimingStep>();
    const steps = timing?.steps ?? [];

    events
      .filter((event) => STATE_CHANGING_EVENTS.includes(event.type))
      .forEach((event, index) => {
        const step = steps[index];

        if (step) map.set(event.id, step);
      });

    return map;
  }, [events, timing]);
}

export function ServiceOrderTimeline({
  events,
  timing,
}: ServiceOrderTimelineProps) {
  const { getActorName } = useActorNames();
  const stepsByEventId = useStepsByEventId(events, timing);

  if (events.length === 0) {
    return (
      <p className="text-center text-gray-500 py-4">
        Nenhum evento registrado ainda.
      </p>
    );
  }

  return (
    <ul className="space-y-3">
      {events.map((event) => {
        const actor = getActorName(event.actorAccountId);
        const step = stepsByEventId.get(event.id);
        const elapsed = formatHours(step?.elapsedHours);
        const blocked = formatHoursShort(step?.blockedHours);

        return (
          <li key={event.id} className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <span className="flex items-center gap-2 text-gray-800">
                {event.type === "DIVERGENCE_OPENED" && (
                  <AlertTriangle className="w-4 h-4 shrink-0 text-amber-600" />
                )}

                {event.type === "DIVERGENCE_RESOLVED" && (
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-green-600" />
                )}

                <span>
                  {/* Só transições têm origem e destino; o resto ganha o rótulo. */}
                  {event.toState ? (
                    <>
                      {event.fromState ? `${event.fromState.name} → ` : ""}
                      {event.toState.name}
                    </>
                  ) : (
                    <>
                      {SERVICE_ORDER_EVENT_LABELS[event.type] ?? event.type}
                      {event.fromState && (
                        <span className="text-gray-500">
                          {" "}
                          · {event.fromState.name}
                        </span>
                      )}
                    </>
                  )}
                </span>
              </span>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-gray-500">
                {/* Sem nome quando a ação veio do portal do cidadão. */}
                {actor && <span>Alterado por: {actor}</span>}

                <span className="whitespace-nowrap">
                  {formatDate(new Date(event.createdAt))}
                </span>
              </div>
            </div>

            {/*
              `elapsedHours` vem null na etapa final: a OS descansa nela, então
              a linha some em vez de anunciar "0 horas".
            */}
            {elapsed && (
              <p className="text-xs text-gray-600 mt-1">
                Tempo: {elapsed}
                {step && step.blockedHours > 0 && (
                  <span className="text-amber-700">
                    {" "}
                    ({blocked} em divergência)
                  </span>
                )}
                {step?.isCurrent && !timing?.isFinished && " · em andamento"}
              </p>
            )}

            {event.note && (
              <p className="text-sm text-gray-600 mt-1">{event.note}</p>
            )}
          </li>
        );
      })}
    </ul>
  );
}
