import type { ServiceOrder } from "../../entities/ServiceOrder";
import { httpClient } from "../httpClient";

export interface AssignAssetParams {
  id: string;
  assetId: string;
}

/**
 * Atribui (ou troca) o ativo da OS. Ao trocar, o anterior é liberado
 * automaticamente pelo backend.
 */
export async function assignAsset({ id, assetId }: AssignAssetParams) {
  const { data } = await httpClient.patch<ServiceOrder>(
    `/service-orders/${id}/asset`,
    { assetId },
  );

  return data;
}
