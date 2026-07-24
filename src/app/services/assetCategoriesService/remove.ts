import { httpClient } from "../httpClient";

export async function remove(id: string) {
  const { data } = await httpClient.delete(`/asset-categories/${id}`);

  return data;
}
