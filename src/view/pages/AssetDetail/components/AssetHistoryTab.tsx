import { useAssetEvents } from "../../../../app/hooks/useAssetEvents";
import { useActorNames } from "../../../../app/hooks/useActorNames";
import { Spinner } from "../../../components/Spinner";
import { formatDate } from "../../../../app/utils/formatDate";
import { getAssetEventDetail } from "../../../../app/utils/getAssetEventDetail";
import { ASSET_EVENT_LABELS } from "../../../../app/config/assetOptions";

interface AssetHistoryTabProps {
  assetId: string;
}

export function AssetHistoryTab({ assetId }: AssetHistoryTabProps) {
  const { events, isLoading } = useAssetEvents(assetId);
  const { getActorName } = useActorNames();

  if (isLoading) {
    return (
      <div className="w-full py-6 flex items-center justify-center">
        <Spinner className="w-6 h-6" />
      </div>
    );
  }

  if (events.length === 0) {
    return (
      <p className="text-center text-gray-500 py-6">
        Nenhum evento registrado ainda.
      </p>
    );
  }

  return (
    <ul className="space-y-3">
      {events.map((event) => {
        const detail = getAssetEventDetail(event);
        const actor = getActorName(event.actorAccountId);

        return (
          <li key={event.id} className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
              <span className="text-gray-800">
                {ASSET_EVENT_LABELS[event.type] ?? event.type}
                {detail && (
                  <span className="text-gray-500"> — {detail}</span>
                )}
              </span>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-gray-500">
                {actor && <span>Por: {actor}</span>}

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
