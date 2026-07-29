import { httpClient } from "../httpClient";

export interface UpdateServiceParams {
  id: string;
  name?: string;
  description?: string;
  /** Rótulo de agrupamento na tela (antigo `category`). */
  group?: string;
  assetCategoryId?: string;
  requiresAsset?: boolean;
  allowsCitizenRequest?: boolean;
  isActive?: boolean;
}

export async function update({ id, ...params }: UpdateServiceParams) {
  const { data } = await httpClient.patch(`/services/${id}`, params);

  return data;
}
