import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import type {
  AbuseDimension,
  AbuseRankingItem,
} from "../../../../app/entities/ServiceOrderAbuse";
import { ACTIVITY_LABELS } from "../../../../app/config/activityOptions";
import { cn } from "../../../../app/utils/cn";
import { formatDate } from "../../../../app/utils/formatDate";
import { AbuseReasonBadges } from "./AbuseReasonBadges";

interface AbuseRankingTableProps {
  items: AbuseRankingItem[];
  dimension: AbuseDimension;
  threshold: number;
}

/** Colunas cruzadas: a dimensão da própria aba é sempre 1, então some. */
const CROSS_COLUMNS: Record<
  AbuseDimension,
  { key: keyof AbuseRankingItem["distinct"]; label: string; hint: string }[]
> = {
  cpf: [
    { key: "addresses", label: "Endereços", hint: "endereços distintos" },
    { key: "contacts", label: "Telefones", hint: "telefones distintos" },
    { key: "emails", label: "E-mails", hint: "e-mails distintos" },
  ],
  address: [
    { key: "cpfs", label: "CPFs", hint: "CPFs distintos" },
    { key: "contacts", label: "Telefones", hint: "telefones distintos" },
    { key: "emails", label: "E-mails", hint: "e-mails distintos" },
  ],
  contact: [
    { key: "cpfs", label: "CPFs", hint: "CPFs distintos" },
    { key: "addresses", label: "Endereços", hint: "endereços distintos" },
    { key: "emails", label: "E-mails", hint: "e-mails distintos" },
  ],
  email: [
    { key: "cpfs", label: "CPFs", hint: "CPFs distintos" },
    { key: "addresses", label: "Endereços", hint: "endereços distintos" },
    { key: "contacts", label: "Telefones", hint: "telefones distintos" },
  ],
};

export function AbuseRankingTable({
  items,
  dimension,
  threshold,
}: AbuseRankingTableProps) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const columns = CROSS_COLUMNS[dimension];

  if (items.length === 0) {
    return (
      <p className="text-center text-gray-500 py-10 bg-[#f1f3f5] rounded-2xl">
        Nenhum caso acima do limite de {threshold} no período.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      {items.map((item) => {
        const isOpen = expanded === item.key;

        return (
          <div
            key={item.key}
            className="bg-white rounded-xl shadow-sm overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setExpanded(isOpen ? null : item.key)}
              className="w-full text-left p-4 cursor-pointer hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-2 min-w-0">
                  {isOpen ? (
                    <ChevronDown className="w-4 h-4 mt-1 shrink-0 text-gray-400" />
                  ) : (
                    <ChevronRight className="w-4 h-4 mt-1 shrink-0 text-gray-400" />
                  )}

                  <div className="min-w-0">
                    <p className="font-semibold text-gray-800 truncate">
                      {item.label}
                    </p>

                    <p className="text-xs text-gray-500">
                      {formatDate(new Date(item.firstAt))} —{" "}
                      {formatDate(new Date(item.lastAt))}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <AbuseReasonBadges reasons={item.reasons} />

                  <span className="bg-red-100 text-red-800 text-sm font-bold px-2.5 py-0.5 rounded">
                    {item.total}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 pl-6 text-xs text-gray-600">
                {columns.map((column) => {
                  const value = item.distinct[column.key];

                  return (
                    <span key={column.key} title={column.hint}>
                      {column.label}:{" "}
                      <strong
                        className={cn(
                          value > 1 ? "text-amber-700" : "text-gray-800",
                        )}
                      >
                        {value}
                      </strong>
                    </span>
                  );
                })}

                <span title="serviços distintos">
                  Serviços: <strong>{item.distinct.services}</strong>
                </span>

                <span title={`maior rajada dentro da janela`}>
                  Pico: <strong>{item.maxInWindow}</strong>
                </span>

                {item.cancellationRate !== null && (
                  <span title="OS canceladas sobre o total">
                    Cancelamento:{" "}
                    <strong
                      className={cn(
                        item.cancellationRate >= 50
                          ? "text-red-600"
                          : "text-gray-800",
                      )}
                    >
                      {item.cancellationRate}%
                    </strong>
                  </span>
                )}
              </div>
            </button>

            {isOpen && (
              <div className="border-t border-gray-100 bg-gray-50 px-4 py-3">
                <p className="text-xs font-semibold text-gray-500 uppercase mb-2">
                  {item.orders.length} ordens
                </p>

                <div className="space-y-2 max-h-80 overflow-y-auto">
                  {item.orders.map((order) => (
                    <div
                      key={order.id}
                      className="bg-white rounded-lg p-3 text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <Link
                            to={`/service-orders/detail/${order.id}`}
                            className="font-semibold text-[#00786f] hover:underline"
                          >
                            {order.protocol}
                          </Link>

                          <span className="text-xs px-2 py-0.5 rounded-full bg-gray-200 text-gray-700">
                            {order.status ?? "—"}
                          </span>

                          {order.origin === "CITIZEN" && (
                            <span className="text-xs px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">
                              Portal
                            </span>
                          )}
                        </div>

                        <p className="text-gray-700 truncate">
                          {order.requesterName}
                          {order.service && ` · ${order.service}`}
                          {order.activity &&
                            ` · ${ACTIVITY_LABELS[order.activity]}`}
                        </p>

                        {order.address && (
                          <p className="text-xs text-gray-500 truncate">
                            {order.address}
                            {order.insideCity === false && " · fora do município"}
                          </p>
                        )}
                      </div>

                      <span className="text-xs text-gray-500 whitespace-nowrap">
                        {formatDate(new Date(order.createdAt))}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
