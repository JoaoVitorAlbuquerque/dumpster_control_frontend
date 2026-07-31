import { httpClient } from "../httpClient";

export interface RequestImageUploadUrlParams {
  serviceId: string;
  filename: string;
  contentType: string;
}

export interface RequestImageUploadUrlResponse {
  uploadUrl: string;
  storageKey: string;
}

/** Passo 1 de 3: pede a URL pre-signed. Só aceita `image/*`. */
export async function requestImageUploadUrl({
  serviceId,
  ...params
}: RequestImageUploadUrlParams) {
  const { data } = await httpClient.post<RequestImageUploadUrlResponse>(
    `/services/${serviceId}/image/upload-url`,
    params,
  );

  return data;
}
