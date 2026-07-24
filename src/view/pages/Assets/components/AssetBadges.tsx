import { cn } from "../../../../app/utils/cn";
import type { AssetKind, AssetStatus } from "../../../../app/entities/Asset";
import {
  ASSET_KIND_LABELS,
  ASSET_STATUS_LABELS,
} from "../../../../app/config/assetOptions";

export function AssetKindBadge({ kind }: { kind: AssetKind }) {
  return (
    <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-slate-500 font-semibold text-white text-xs whitespace-nowrap">
      {ASSET_KIND_LABELS[kind]}
    </span>
  );
}

export function AssetStatusBadge({ status }: { status: AssetStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center px-3 py-1 rounded-full bg-green-500 font-semibold text-white text-xs whitespace-nowrap",
        status === "IN_USE" && "bg-amber-500",
        status === "MAINTENANCE" && "bg-yellow-600",
        status === "INACTIVE" && "bg-red-500",
      )}
    >
      {ASSET_STATUS_LABELS[status]}
    </span>
  );
}
