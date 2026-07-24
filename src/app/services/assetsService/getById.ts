import type { Asset } from "../../entities/Asset";
import { httpClient } from "../httpClient";

export async function getById(id: string) {
  const { data } = await httpClient.get<Asset>(`/assets/${id}`);

  return data;
}
