import { httpClient } from "../httpClient";

export async function deactivate(id: string) {
  const { data } = await httpClient.delete(`/tenants/${id}`);

  return data;
}
