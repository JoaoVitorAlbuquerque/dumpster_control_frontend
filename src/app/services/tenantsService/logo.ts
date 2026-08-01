import type { Tenant } from "../../entities/Tenant";
import { httpClient } from "../httpClient";

export interface RequestLogoUploadUrlParams {
  tenantId: string;
  filename: string;
  contentType: string;
}

export interface UploadUrlResponse {
  uploadUrl: string;
  storageKey: string;
}

/** Passo 1 de 3. Só aceita `image/*`. */
export async function requestLogoUploadUrl({
  tenantId,
  ...params
}: RequestLogoUploadUrlParams) {
  const { data } = await httpClient.post<UploadUrlResponse>(
    `/tenants/${tenantId}/logo/upload-url`,
    params,
  );

  return data;
}

export interface ConfirmLogoParams {
  tenantId: string;
  storageKey: string;
  contentType: string;
}

/** Passo 3 de 3. Trocar a logo apaga a anterior automaticamente. */
export async function confirmLogo({ tenantId, ...params }: ConfirmLogoParams) {
  const { data } = await httpClient.post<Tenant>(
    `/tenants/${tenantId}/logo`,
    params,
  );

  return data;
}

export async function removeLogo(tenantId: string) {
  const { data } = await httpClient.delete<Tenant>(`/tenants/${tenantId}/logo`);

  return data;
}
