import { cn } from "../../../../app/utils/cn";

export type AssetDetailTab = "data" | "attachments" | "history";

const TABS: { key: AssetDetailTab; label: string }[] = [
  { key: "data", label: "Dados" },
  { key: "attachments", label: "Anexos" },
  { key: "history", label: "Histórico" },
];

interface AssetTabsProps {
  active: AssetDetailTab;
  onChange(tab: AssetDetailTab): void;
}

export function AssetTabs({ active, onChange }: AssetTabsProps) {
  return (
    <div className="flex items-center gap-1 border-b border-gray-200 overflow-x-auto">
      {TABS.map((tab) => (
        <button
          key={tab.key}
          type="button"
          onClick={() => onChange(tab.key)}
          className={cn(
            "px-4 py-2 text-sm font-medium whitespace-nowrap border-b-2 -mb-px transition-colors cursor-pointer",
            active === tab.key
              ? "border-teal-600 text-teal-700"
              : "border-transparent text-gray-500 hover:text-gray-700",
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
