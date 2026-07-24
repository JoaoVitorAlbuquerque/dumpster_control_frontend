import type { AssetAttachment, AttachmentKind } from "../../entities/Asset";
import { httpClient } from "../httpClient";

export interface CreateAttachmentParams {
  assetId: string;
  kind: AttachmentKind;
  storageKey: string;
  filename: string;
  contentType: string;
  size?: number;
}

export async function createAttachment({
  assetId,
  ...params
}: CreateAttachmentParams) {
  const { data } = await httpClient.post<AssetAttachment>(
    `/assets/${assetId}/attachments`,
    params,
  );

  return data;
}
