import type { AssetEvent } from "../../entities/Asset";
import { httpClient } from "../httpClient";

export async function getEvents(assetId: string) {
  const { data } = await httpClient.get<AssetEvent[]>(
    `/assets/${assetId}/events`,
  );

  return data;
}
