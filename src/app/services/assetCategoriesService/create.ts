import type { AssetKind } from "../../entities/Asset";
import { httpClient } from "../httpClient";

export interface CreateAssetCategoryParams {
  kind: AssetKind;
  name: string;
  description?: string;
}

export async function create(params: CreateAssetCategoryParams) {
  const { data } = await httpClient.post("/asset-categories", params);

  return data;
}
