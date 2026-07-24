import type { AssetAttachment } from "../../entities/Asset";
import { httpClient } from "../httpClient";

export async function getAttachments(assetId: string) {
  const { data } = await httpClient.get<AssetAttachment[]>(
    `/assets/${assetId}/attachments`,
  );

  return data;
}
