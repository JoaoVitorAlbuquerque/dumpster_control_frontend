import { cn } from "../../../../app/utils/cn";
import type { ServiceOrder } from "../../../../app/entities/ServiceOrder";
import type { WorkflowState } from "../../../../app/entities/Workflow";
import { ServiceOrderCard } from "./ServiceOrderCard";

interface ServiceOrderBoardColumnProps {
  state: WorkflowState;
  orders: ServiceOrder[];
  onSelectOrder(order: ServiceOrder): void;
}

const CATEGORY_HEADER_COLOR: Record<string, string> = {
  OPEN: "bg-slate-200 text-slate-800",
  IN_PROGRESS: "bg-amber-200 text-amber-900",
  DONE: "bg-green-200 text-green-900",
  CANCELLED: "bg-red-200 text-red-900",
};

export function ServiceOrderBoardColumn({
  state,
  orders,
  onSelectOrder,
}: ServiceOrderBoardColumnProps) {
  return (
    <div className="bg-[#f1f3f5] rounded-2xl w-72 shrink-0 flex flex-col max-h-[70vh]">
      <div
        className={cn(
          "rounded-t-2xl px-3 py-2 flex items-center justify-between font-semibold text-sm",
          CATEGORY_HEADER_COLOR[state.category ?? "OPEN"] ??
            CATEGORY_HEADER_COLOR.OPEN,
        )}
      >
        <span>{state.name}</span>
        <span className="bg-white/60 rounded-full px-2 text-xs">
          {orders.length}
        </span>
      </div>

      <div className="p-2 space-y-2 overflow-y-auto">
        {orders.map((order) => (
          <ServiceOrderCard key={order.id} order={order} onClick={onSelectOrder} />
        ))}

        {orders.length === 0 && (
          <p className="text-center text-xs text-gray-400 py-4">
            Nenhuma OS aqui.
          </p>
        )}
      </div>
    </div>
  );
}
