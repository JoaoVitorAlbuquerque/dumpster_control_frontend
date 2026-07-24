import { useAssetEvents } from "../../../../app/hooks/useAssetEvents";
import { Spinner } from "../../../components/Spinner";
import { formatDate } from "../../../../app/utils/formatDate";

interface AssetHistoryTabProps {
  assetId: string;
}

export function AssetHistoryTab({ assetId }: AssetHistoryTabProps) {
  const { events, isLoading } = useAssetEvents(assetId);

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
      {events.map((event) => (
        <li
          key={event.id}
          className="bg-white rounded-xl p-4 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1"
        >
          <span className="text-gray-800">{event.description}</span>
          <span className="text-sm text-gray-500 whitespace-nowrap">
            {formatDate(new Date(event.createdAt))}
          </span>
        </li>
      ))}
    </ul>
  );
}
