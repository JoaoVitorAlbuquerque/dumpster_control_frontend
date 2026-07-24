import { createContext, useMemo, useState } from "react";
import { getTenantSlug } from "../utils/getTenantSlug";

interface TenantContextValue {
  slug: string | undefined;
  tenantId: string | undefined;
  setTenantId(tenantId: string | undefined): void;
  hasFeature(key: string, fallback?: boolean): boolean;
}

export const TenantContext = createContext({} as TenantContextValue);

export function TenantProvider({ children }: { children: React.ReactNode }) {
  const slug = useMemo(() => getTenantSlug(), []);
  const [tenantId, setTenantId] = useState<string | undefined>(undefined);

  // Nenhum endpoint público expõe a config do tenant hoje (GET /tenants/:id é
  // SUPER_ADMIN only), então o mapa de features começa vazio. Quando essa
  // fonte de dados existir, basta popular este objeto - os consumidores de
  // hasFeature() não precisam mudar.
  const features: Record<string, boolean> = {};

  function hasFeature(key: string, fallback = false) {
    return features[key] ?? fallback;
  }

  return (
    <TenantContext.Provider value={{ slug, tenantId, setTenantId, hasFeature }}>
      {children}
    </TenantContext.Provider>
  );
}
