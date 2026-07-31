import type { AbuseReason } from "../../../../app/entities/ServiceOrderAbuse";

const REASON_META: Record<
  AbuseReason,
  { label: string; title: string; className: string }
> = {
  VOLUME: {
    label: "Volume",
    title: "Passou do limite total do período",
    className: "bg-red-100 text-red-800",
  },
  BURST: {
    label: "Rajada",
    title: "Muitas aberturas dentro da janela, mesmo sem atingir o total",
    className: "bg-amber-100 text-amber-800",
  },
};

export function AbuseReasonBadges({ reasons }: { reasons: AbuseReason[] }) {
  return (
    <div className="flex items-center gap-1">
      {reasons.map((reason) => (
        <span
          key={reason}
          title={REASON_META[reason].title}
          className={`text-xs font-semibold px-2 py-0.5 rounded-full ${REASON_META[reason].className}`}
        >
          {REASON_META[reason].label}
        </span>
      ))}
    </div>
  );
}
