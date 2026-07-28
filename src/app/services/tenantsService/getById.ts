import type { Tenant } from "../../entities/Tenant";
import { httpClient } from "../httpClient";

export async function getById(id: string) {
  const { data } = await httpClient.get<Tenant>(`/tenants/${id}`);

  return data;
}
