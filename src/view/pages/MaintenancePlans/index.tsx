import { useState } from "react";
import { cn } from "../../../app/utils/cn";
import { MaintenancePlansList } from "./components/MaintenancePlansList";
import { MaintenanceDuePanel } from "./components/MaintenanceDuePanel";

type PlansTab = "plans" | "due";

const TABS: { value: PlansTab; label: string }[] = [
  { value: "plans", label: "Planos" },
  { value: "due", label: "Vencimentos" },
];

export function MaintenancePlansPage() {
  const [tab, setTab] = useState<PlansTab>("plans");

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-md px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold text-gray-800">
            Planos preventivos
          </h1>
          <p className="text-sm text-gray-500">
            Para criar um plano, use a aba Manutenção no detalhe do ativo.
          </p>
        </div>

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

      {tab === "plans" ? <MaintenancePlansList /> : <MaintenanceDuePanel />}
    </div>
  );
}
