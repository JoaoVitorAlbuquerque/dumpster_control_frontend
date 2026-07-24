import type { AttachmentKind } from "../../entities/Asset";
import { httpClient } from "../httpClient";

export interface CreateAttachmentUploadUrlParams {
  assetId: string;
  kind: AttachmentKind;
  filename: string;
  contentType: string;
}

export interface CreateAttachmentUploadUrlResponse {
  uploadUrl: string;
  storageKey: string;
}

export async function createAttachmentUploadUrl({
  assetId,
  ...params
}: CreateAttachmentUploadUrlParams) {
  const { data } = await httpClient.post<CreateAttachmentUploadUrlResponse>(
    `/assets/${assetId}/attachments/upload-url`,
    params,
  );

  return data;
}
