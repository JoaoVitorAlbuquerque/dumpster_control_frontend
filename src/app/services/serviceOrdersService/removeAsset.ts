import { httpClient } from "../httpClient";

/** Remove o ativo da OS, liberando-o. */
export async function removeAsset(id: string) {
  const { data } = await httpClient.delete(`/service-orders/${id}/asset`);

  return data;
}
