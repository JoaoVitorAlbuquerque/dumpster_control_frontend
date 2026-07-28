import type { CreatedTenant } from "../../entities/Tenant";
import { httpClient } from "../httpClient";

export interface CreateTenantParams {
  slug: string;
  name: string;
  cnpj?: string;
  adminName: string;
  adminEmail: string;
  adminCpf: string;
  adminPassword: string;
}

export async function create(params: CreateTenantParams) {
  const { data } = await httpClient.post<CreatedTenant>("/tenants", params);

  return data;
}
