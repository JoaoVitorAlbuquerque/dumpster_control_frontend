import type { ServiceOrderEvent } from "../../../../app/entities/ServiceOrder";
import { formatDate } from "../../../../app/utils/formatDate";

interface ServiceOrderTimelineProps {
  events: ServiceOrderEvent[];
}

export function ServiceOrderTimeline({ events }: ServiceOrderTimelineProps) {
  if (events.length === 0) {
    return (
      <p className="text-center text-gray-500 py-4">
        Nenhum evento registrado ainda.
      </p>
    );
  }

  return (
    <ul className="space-y-3">
      {events.map((event) => (
        <li key={event.id} className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <span className="text-gray-800">
              {event.fromState ? `${event.fromState.name} → ` : ""}
              {event.toState?.name ?? "-"}
            </span>

            <span className="text-sm text-gray-500 whitespace-nowrap">
              {formatDate(new Date(event.createdAt))}
            </span>
          </div>

          {event.note && (
            <p className="text-sm text-gray-600 mt-1">{event.note}</p>
          )}
        </li>
      ))}
    </ul>
  );
}
