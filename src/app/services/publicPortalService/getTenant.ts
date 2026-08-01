import type { PublicTenant } from "../../entities/Tenant";
import { httpClient } from "../httpClient";

/** Identidade da prefeitura. Rota pública — exige só o header `x-tenant`. */
export async function getTenant() {
  const { data } = await httpClient.get<PublicTenant>("/public/tenant");

  return data;
}
