import { AlertTriangle, Truck } from "lucide-react";
import type { ServiceOrder } from "../../../../app/entities/ServiceOrder";
import { cn } from "../../../../app/utils/cn";
import { formatDate } from "../../../../app/utils/formatDate";
import { UserIcon } from "../../../components/icons/UserIcon";

interface ServiceOrderCardProps {
  order: ServiceOrder;
  onClick(order: ServiceOrder): void;
}

export function ServiceOrderCard({ order, onClick }: ServiceOrderCardProps) {
  return (
    <button
      type="button"
      onClick={() => onClick(order)}
      className={cn(
        "w-full text-left bg-white rounded-xl p-3 shadow-sm space-y-2 cursor-pointer hover:bg-gray-50 transition-colors",
        order.hasOpenDivergence && "border-2 border-red-600",
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <span className="font-medium text-gray-800 text-sm">
          {order.requesterName}
        </span>

        <div className="flex items-center gap-2 flex-wrap text-xs">
          <span className="py-1 rounded-full bg-gray-200 text-gray-800">
            <p className="font-semibold px-3">{order.protocol}</p>
          </span>
        </div>

        {order.priority && (
          <span
            className={cn(
              "text-xs font-semibold px-2 py-0.5 rounded-full text-white whitespace-nowrap shrink-0",
              order.priority === "HIGH" ? "bg-red-500" : "bg-slate-500",
            )}
          >
            {order.priority === "HIGH" ? "Alta" : "Baixa"}
          </span>
        )}
      </div>

      {/* A listagem só recebe o sinalizador; os motivos ficam no detalhe. */}
      {order.hasOpenDivergence && (
        <span className="flex w-fit items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
          <AlertTriangle className="w-3 h-3" />
          Travada
        </span>
      )}

      {order.address && (
        <p className="text-xs text-gray-500 truncate">{order.address}</p>
      )}

      {order.asset && (
        <p className="text-xs text-gray-600 truncate flex items-center gap-1">
          <Truck className="w-3 h-3 shrink-0" />
          {order.asset.code} — {order.asset.name}
        </p>
      )}

      <div className="flex items-center justify-between text-xs text-gray-500 pt-1 border-t border-gray-100">
        <span className="flex items-center gap-1">
          <UserIcon className="w-3 h-3" />
          {order.assignedTo?.name ?? "Não atribuído"}
        </span>

        <span>{formatDate(new Date(order.createdAt))}</span>
      </div>
    </button>
  );
}
