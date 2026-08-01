import type { Tenant } from "../../entities/Tenant";
import { httpClient } from "../httpClient";

export interface UpdateTenantParams {
  id: string;
  name?: string;
  cnpj?: string;
  isActive?: boolean;
  /** Nome exibido no portal, se diferente do oficial. */
  displayName?: string;
  /** `#RRGGBB`. */
  primaryColor?: string;
  /** Mesclado com o config atual — não apaga limite geográfico nem marca. */
  config?: Record<string, unknown>;
}

export async function update({ id, ...params }: UpdateTenantParams) {
  const { data } = await httpClient.patch<Tenant>(`/tenants/${id}`, params);

  return data;
}
