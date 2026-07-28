export interface Tenant {
  id: string;
  slug: string;
  name: string;
  cnpj?: string | null;
  isActive: boolean;
  config?: Record<string, unknown> | null;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string | null;
}

/** Administrador inicial provisionado junto com a prefeitura. */
export interface TenantAdmin {
  id: string;
  name: string;
  email: string;
  role: string;
}

/** Resposta de POST /tenants. */
export interface CreatedTenant {
  tenant: Tenant;
  admin: TenantAdmin;
}
