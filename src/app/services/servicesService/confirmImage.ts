import type { Service } from "../../entities/Service";
import { httpClient } from "../httpClient";

export interface ConfirmImageParams {
  serviceId: string;
  storageKey: string;
  contentType: string;
}

/** Passo 3 de 3: confirma o upload. Substitui e apaga a capa anterior. */
export async function confirmImage({
  serviceId,
  ...params
}: ConfirmImageParams) {
  const { data } = await httpClient.post<Service>(
    `/services/${serviceId}/image`,
    params,
  );

  return data;
}
