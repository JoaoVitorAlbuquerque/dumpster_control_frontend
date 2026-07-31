import { MapPinned } from "lucide-react";
import { Link } from "react-router-dom";
import type { ServiceOrderAnalyticsGeo } from "../../../../app/entities/ServiceOrderAnalytics";
import { cn } from "../../../../app/utils/cn";

interface GeoPanelProps {
  data: ServiceOrderAnalyticsGeo;
}

/** Qualidade do endereço: só OS geocodificadas viram pino no mapa. */
export function GeoPanel({ data }: GeoPanelProps) {
  const rows = [
    { label: "Localizadas", value: data.geocoded, tone: "ok" as const },
    { label: "Localizando", value: data.pending, tone: "warn" as const },
    { label: "Falharam", value: data.failed, tone: "bad" as const },
    { label: "Sem endereço", value: data.withoutAddress, tone: "mute" as const },
  ];

  return (
    <div className="bg-white rounded-xl p-4">
      <div className="flex items-center justify-between gap-2 mb-3">
        <h3 className="font-bold text-gray-800">Geocodificação</h3>

        <Link
          to="/service-orders/map"
          className="text-sm text-[#00786f] font-semibold flex items-center gap-1"
        >
          <MapPinned className="w-4 h-4" />
          Mapa
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {rows.map((row) => (
          <div key={row.label}>
            <p className="text-xs text-gray-500">{row.label}</p>
            <p
              className={cn(
                "text-lg font-bold",
                row.tone === "bad" && row.value > 0
                  ? "text-red-600"
                  : row.tone === "warn" && row.value > 0
                    ? "text-amber-600"
                    : "text-gray-800",
              )}
            >
              {row.value}
            </p>
          </div>
        ))}
      </div>

      {data.outsideCity > 0 && (
        <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 mt-3">
          {data.outsideCity}{" "}
          {data.outsideCity === 1 ? "endereço caiu" : "endereços caíram"} fora do
          município.
        </p>
      )}
    </div>
  );
}
