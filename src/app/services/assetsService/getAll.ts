import type { Asset, AssetKind, AssetStatus } from "../../entities/Asset";
import { httpClient } from "../httpClient";

export interface AssetFilters {
  kind?: AssetKind;
  status?: AssetStatus;
  categoryId?: string;
  search?: string;
}

type AssetsResponse = {
  data: Asset[];
  totalCount: number;
};

export async function getAll(
  filters: AssetFilters & { page: number; limit: number },
): Promise<AssetsResponse> {
  const params: Record<string, unknown> = {
    page: filters.page,
    limit: filters.limit,
    kind: filters.kind ?? undefined,
    status: filters.status ?? undefined,
    categoryId: filters.categoryId ?? undefined,
    search: filters.search ?? undefined,
  };

  Object.keys(params).forEach(
    (key) => params[key] === undefined && delete params[key],
  );

  const { data } = await httpClient.get<AssetsResponse>("/assets", {
    params,
  });

  return data;
}
