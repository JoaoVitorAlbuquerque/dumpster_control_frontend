import type { AssetKind } from "./Asset";

export interface AssetCategory {
  id: string;
  kind: AssetKind;
  name: string;
  description?: string;
  isActive?: boolean;
}
