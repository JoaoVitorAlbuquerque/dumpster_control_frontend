import type { AssetCategory } from "../../entities/AssetCategory";
import { httpClient } from "../httpClient";

export async function getAll() {
  const { data } = await httpClient.get<AssetCategory[]>("/asset-categories");

  return data;
}
