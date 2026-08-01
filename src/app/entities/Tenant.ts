export interface Tenant {
  id: string;
  slug: string;
  name: string;
  cnpj?: string | null;
  isActive: boolean;
  /** Configuração livre. Um PATCH parcial é **mesclado**, não substitui. */
  config?: Record<string, unknown> | null;
  /** URL de CDN da logo. A `logoKey` nunca é exposta pela API. */
  logoUrl?: string;
  /**
   * O polígono em si pode ter dezenas de KB, então listagem e detalhe só dizem
   * se existe — busque-o em `GET /tenants/:id/city-boundary`.
   */
  hasCityBoundary: boolean;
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

/** Identidade da prefeitura para o portal do cidadão (rota pública). */
export interface PublicTenant {
  slug: string;
  name: string;
  /** Cai para `name` quando não configurado. */
  displayName: string;
  logoUrl?: string;
  /** `#RRGGBB` — use como custom property CSS para tematizar o portal. */
  primaryColor: string | null;
  cityName: string | null;
  state: string | null;
}
