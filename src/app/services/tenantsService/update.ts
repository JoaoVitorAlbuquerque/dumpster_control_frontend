import type { Tenant } from "../../entities/Tenant";
import { httpClient } from "../httpClient";

export interface UpdateTenantParams {
  id: string;
  name?: string;
  cnpj?: string;
  isActive?: boolean;
}

export async function update({ id, ...params }: UpdateTenantParams) {
  const { data } = await httpClient.patch<Tenant>(`/tenants/${id}`, params);

  return data;
}
