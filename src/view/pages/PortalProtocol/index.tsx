import { ArrowLeft, Star } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { ACTIVITY_LABELS } from "../../../app/config/activityOptions";
import { usePublicServiceOrder } from "../../../app/hooks/usePublicServiceOrder";
import { cn } from "../../../app/utils/cn";
import { formatDate } from "../../../app/utils/formatDate";
import { GeocodeStatusPanel } from "../../components/GeocodeStatusPanel";
import { PortalHeader } from "../../components/PortalHeader";
import { Spinner } from "../../components/Spinner";
import { RatingForm } from "./components/RatingForm";
import { TrackingMap } from "./components/TrackingMap";

const CATEGORY_BADGE_COLOR: Record<string, string> = {
  OPEN: "bg-slate-500",
  IN_PROGRESS: "bg-amber-500",
  DONE: "bg-green-500",
  CANCELLED: "bg-red-500",
};

export function PortalProtocol() {
  const { protocol } = useParams<{ protocol: string }>();
  const { tracking, isLoading, isError } = usePublicServiceOrder(protocol);

  return (
    <div className="max-w-2xl mx-auto">
      <PortalHeader />

      <Link
        to="/portal"
        className="flex items-center gap-1 text-gray-600 hover:text-gray-800 text-sm mb-3"
      >
        <ArrowLeft className="w-4 h-4" />
        Voltar ao catálogo
      </Link>

      {isLoading && (
        <div className="w-full py-10 flex items-center justify-center">
          <Spinner className="w-6 h-6" />
        </div>
      )}

      {!isLoading && (isError || !tracking) && (
        <p className="text-center text-gray-500 py-10 bg-[#f1f3f5] rounded-2xl">
          Não encontramos nenhuma solicitação com o protocolo{" "}
          <span className="font-semibold">{protocol}</span>. Confira o número e
          tente novamente.
        </p>
      )}

      {!isLoading && tracking && (
        <div className="space-y-4">
          <div className="bg-teal-50 border border-teal-200 rounded-xl px-4 py-3">
            <p className="text-sm text-teal-800">
              Guarde seu protocolo:{" "}
              <span className="font-bold">{tracking.protocol}</span>
            </p>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm space-y-3">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <h1 className="text-lg font-semibold text-gray-800">
                {tracking.service}
              </h1>

              <span
                className={cn(
                  "text-xs font-semibold px-3 py-1 rounded-full text-white",
                  CATEGORY_BADGE_COLOR[tracking.statusCategory] ??
                    CATEGORY_BADGE_COLOR.OPEN,
                )}
              >
                {tracking.status}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-xs text-gray-500">Solicitante</p>
                <p className="text-gray-800">{tracking.requesterName}</p>
              </div>

              {tracking.activity && (
                <div>
                  <p className="text-xs text-gray-500">Uso da caçamba</p>
                  <p className="text-gray-800">
                    {ACTIVITY_LABELS[tracking.activity]}
                  </p>
                </div>
              )}

              <div>
                <p className="text-xs text-gray-500">Aberto em</p>
                <p className="text-gray-800">
                  {formatDate(new Date(tracking.createdAt))}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Concluído em</p>
                <p className="text-gray-800">
                  {tracking.completedAt
                    ? formatDate(new Date(tracking.completedAt))
                    : "-"}
                </p>
              </div>
            </div>

            {tracking.rating !== null && (
              <div className="flex items-center gap-1 pt-2 border-t border-gray-100">
                <span className="text-sm text-gray-600">Sua avaliação:</span>
                {[1, 2, 3, 4, 5].map((value) => (
                  <Star
                    key={value}
                    className={cn(
                      "w-4 h-4",
                      tracking.rating! >= value
                        ? "fill-amber-400 text-amber-400"
                        : "text-gray-300",
                    )}
                  />
                ))}
              </div>
            )}
          </div>

          {(tracking.address || tracking.geocodeStatus) && (
            <div className="bg-white rounded-xl p-4 shadow-sm space-y-3">
              <h2 className="font-semibold text-gray-800">Endereço</h2>

              <GeocodeStatusPanel
                address={tracking.address}
                addressFormatted={tracking.addressFormatted}
                geocodeStatus={tracking.geocodeStatus}
                geocodeError={tracking.geocodeError}
                insideCity={tracking.insideCity}
              />

              {tracking.geocodeStatus === "DONE" &&
                tracking.latitude != null &&
                tracking.longitude != null && (
                  <TrackingMap
                    latitude={tracking.latitude}
                    longitude={tracking.longitude}
                    title={tracking.addressFormatted ?? tracking.address}
                  />
                )}
            </div>
          )}

          <div className="bg-white rounded-xl p-4 shadow-sm">
            <h2 className="font-semibold text-gray-800 mb-3">Andamento</h2>

            <ul className="space-y-3">
              {tracking.timeline.map((entry, index) => (
                <li
                  key={`${entry.at}-${index}`}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-l-2 border-teal-200 pl-3"
                >
                  <div>
                    <span className="text-gray-800">{entry.state}</span>
                    {entry.note && (
                      <p className="text-sm text-gray-600">{entry.note}</p>
                    )}
                  </div>

                  <span className="text-sm text-gray-500 whitespace-nowrap">
                    {formatDate(new Date(entry.at))}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {tracking.canRate && <RatingForm protocol={tracking.protocol} />}
        </div>
      )}
    </div>
  );
}
