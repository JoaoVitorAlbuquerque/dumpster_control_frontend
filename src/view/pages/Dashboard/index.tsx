import { useState } from "react";
import { cn } from "../../../app/utils/cn";
import { ServiceOrdersDashboard } from "./components/ServiceOrdersDashboard";
import { RequestsDashboard } from "./components/RequestsDashboard";

type DashboardTab = "service-orders" | "requests";

const TABS: { value: DashboardTab; label: string }[] = [
  { value: "service-orders", label: "Ordens de Serviço" },
  { value: "requests", label: "Solicitações de Caçamba" },
];

export function Dashboard() {
  const [tab, setTab] = useState<DashboardTab>("service-orders");

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-md px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <h1 className="text-lg font-semibold text-gray-800">Indicadores</h1>

        <div className="flex items-center gap-1 bg-gray-100 rounded-full p-1 w-full sm:w-auto">
          {TABS.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => setTab(item.value)}
              className={cn(
                "flex-1 sm:flex-none text-xs font-semibold px-4 py-1.5 rounded-full transition-colors cursor-pointer whitespace-nowrap",
                tab === item.value
                  ? "bg-white text-[#00786f] shadow-sm"
                  : "text-gray-600 hover:text-gray-800",
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {tab === "service-orders" ? (
        <ServiceOrdersDashboard />
      ) : (
        <RequestsDashboard />
      )}
    </div>
  );
}
