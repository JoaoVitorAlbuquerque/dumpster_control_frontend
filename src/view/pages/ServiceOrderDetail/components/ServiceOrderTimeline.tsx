import type { ServiceOrderEvent } from "../../../../app/entities/ServiceOrder";
import { useActorNames } from "../../../../app/hooks/useActorNames";
import { formatDate } from "../../../../app/utils/formatDate";

interface ServiceOrderTimelineProps {
  events: ServiceOrderEvent[];
}

export function ServiceOrderTimeline({ events }: ServiceOrderTimelineProps) {
  const { getActorName } = useActorNames();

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

        return (
          <li key={event.id} className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <span className="text-gray-800">
                {event.fromState ? `${event.fromState.name} → ` : ""}
                {event.toState?.name ?? "-"}
              </span>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-gray-500">
                {/* Sem nome quando a ação veio do portal do cidadão. */}
                {actor && <span>Alterado por: {actor}</span>}

                <span className="whitespace-nowrap">
                  {formatDate(new Date(event.createdAt))}
                </span>
              </div>
            </div>

            {event.note && (
              <p className="text-sm text-gray-600 mt-1">{event.note}</p>
            )}
          </li>
        );
      })}
    </ul>
  );
}
