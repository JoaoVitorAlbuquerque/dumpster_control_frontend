import type { ServiceOrderAnalyticsAging } from "../../../../app/entities/ServiceOrderAnalytics";
import { cn } from "../../../../app/utils/cn";

interface AgingPanelProps {
  data: ServiceOrderAnalyticsAging;
}

export function AgingPanel({ data }: AgingPanelProps) {
  const rows = [
    { label: "Até 3 dias", value: data.upTo3Days, tone: "ok" as const },
    { label: "3 a 7 dias", value: data.from3To7Days, tone: "ok" as const },
    { label: "7 a 30 dias", value: data.from7To30Days, tone: "warn" as const },
    { label: "Mais de 30 dias", value: data.over30Days, tone: "bad" as const },
  ];

  const max = Math.max(...rows.map((row) => row.value), 1);

  return (
    <div className="bg-white rounded-xl p-4">
      <h3 className="font-bold text-gray-800">Backlog em aberto</h3>
      <p className="text-sm text-gray-500 mb-3">
        {data.openTotal} OS aguardando
        {data.oldestOpenDays !== null &&
          ` · mais antiga há ${data.oldestOpenDays} dias`}
      </p>

      {data.openTotal === 0 ? (
        <p className="text-sm text-gray-500 py-4 text-center">
          Nenhuma OS em aberto.
        </p>
      ) : (
        <ul className="space-y-2">
          {rows.map((row) => (
            <li key={row.label} className="space-y-1">
              <div className="flex items-center justify-between gap-2 text-sm">
                <span className="text-gray-700">{row.label}</span>
                <span
                  className={cn(
                    "font-semibold",
                    row.tone === "bad" && row.value > 0
                      ? "text-red-600"
                      : "text-gray-800",
                  )}
                >
                  {row.value}
                </span>
              </div>

              <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className={cn(
                    "h-full rounded-full",
                    row.tone === "ok" && "bg-teal-600",
                    row.tone === "warn" && "bg-amber-500",
                    row.tone === "bad" && "bg-red-600",
                  )}
                  style={{ width: `${(row.value / max) * 100}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
