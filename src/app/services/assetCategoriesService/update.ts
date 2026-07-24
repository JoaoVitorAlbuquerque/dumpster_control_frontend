import { httpClient } from "../httpClient";

export interface UpdateAssetCategoryParams {
  id: string;
  name?: string;
  description?: string;
  isActive?: boolean;
}

export async function update({ id, ...params }: UpdateAssetCategoryParams) {
  const { data } = await httpClient.patch(`/asset-categories/${id}`, params);

  return data;
}
