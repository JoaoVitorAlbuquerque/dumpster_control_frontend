import type { AssetFilters } from "../services/assetsService/getAll";
import type { AssetKind, AssetStatus } from "../entities/Asset";

export function getAssetFiltersFromSearchParams(
  searchParams: URLSearchParams,
): AssetFilters {
  const kind = searchParams.get("kind") as AssetKind | null;
  const status = searchParams.get("status") as AssetStatus | null;
  const categoryId = searchParams.get("categoryId");
  const search = searchParams.get("search");

  return {
    kind: kind ?? undefined,
    status: status ?? undefined,
    categoryId: categoryId ?? undefined,
    search: search ?? undefined,
  };
}
