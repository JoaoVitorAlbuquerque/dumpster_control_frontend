import { httpClient } from "../httpClient";

export async function getAttachmentDownloadUrl(attachmentId: string) {
  const { data } = await httpClient.get<{ downloadUrl: string }>(
    `/assets/attachments/${attachmentId}/download-url`,
  );

  return data;
}
