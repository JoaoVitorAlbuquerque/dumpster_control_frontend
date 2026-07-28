import type { Tenant } from "../../entities/Tenant";
import { httpClient } from "../httpClient";

export async function getAll() {
  const { data } = await httpClient.get<Tenant[]>("/tenants");

  return data;
}
