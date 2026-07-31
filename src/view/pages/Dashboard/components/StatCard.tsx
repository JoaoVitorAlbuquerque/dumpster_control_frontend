import { cn } from "../../../../app/utils/cn";

interface StatCardProps {
  title: string;
  /** `null`/`undefined` viram "—" — nunca 0, que significaria outra coisa. */
  value: number | string | null | undefined;
  suffix?: string;
  hint?: string;
  tone?: "default" | "danger" | "warning" | "success";
}

const TONE_CLASS = {
  default: "text-gray-800",
  danger: "text-red-600",
  warning: "text-amber-600",
  success: "text-green-600",
};

export function StatCard({
  title,
  value,
  suffix,
  hint,
  tone = "default",
}: StatCardProps) {
  const isEmpty = value === null || value === undefined || value === "";

  return (
    <div className="bg-white rounded-xl p-4">
      <div className="text-sm text-gray-500">{title}</div>

      <div className={cn("text-2xl font-bold", TONE_CLASS[tone])}>
        {isEmpty ? "—" : value}
        {!isEmpty && suffix && (
          <span className="text-base font-semibold"> {suffix}</span>
        )}
      </div>

      {hint && <div className="text-xs text-gray-400 mt-0.5">{hint}</div>}
    </div>
  );
}
