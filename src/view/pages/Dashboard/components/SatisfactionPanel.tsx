import { Star } from "lucide-react";
import type { ServiceOrderAnalyticsSatisfaction } from "../../../../app/entities/ServiceOrderAnalytics";
import { cn } from "../../../../app/utils/cn";

interface SatisfactionPanelProps {
  data: ServiceOrderAnalyticsSatisfaction;
}

export function SatisfactionPanel({ data }: SatisfactionPanelProps) {
  const byRating = new Map(
    data.distribution.map((item) => [item.rating, item.count]),
  );
  const max = Math.max(...data.distribution.map((item) => item.count), 1);

  return (
    <div className="bg-white rounded-xl p-4">
      <h3 className="font-bold text-gray-800 mb-3">Satisfação</h3>

      {data.count === 0 ? (
        <p className="text-sm text-gray-500 py-4 text-center">
          Nenhuma avaliação no período.
        </p>
      ) : (
        <>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-gray-800">
              {data.average?.toFixed(2) ?? "—"}
            </span>

            <div className="flex items-center gap-0.5">
              {[1, 2, 3, 4, 5].map((value) => (
                <Star
                  key={value}
                  className={cn(
                    "w-4 h-4",
                    (data.average ?? 0) >= value
                      ? "fill-amber-400 text-amber-400"
                      : "text-gray-300",
                  )}
                />
              ))}
            </div>
          </div>

          <p className="text-xs text-gray-500 mb-3">
            {data.count} avaliações
            {data.responseRate !== null &&
              ` · ${data.responseRate}% das concluídas responderam`}
          </p>

          <ul className="space-y-1.5">
            {[5, 4, 3, 2, 1].map((rating) => {
              const count = byRating.get(rating) ?? 0;

              return (
                <li key={rating} className="flex items-center gap-2 text-xs">
                  <span className="w-3 text-gray-600">{rating}</span>
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />

                  <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-amber-400 rounded-full"
                      style={{ width: `${(count / max) * 100}%` }}
                    />
                  </div>

                  <span className="w-6 text-right text-gray-700">{count}</span>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </div>
  );
}
