import { useEffect } from "react";
import { usePublicTenant } from "../../app/hooks/usePublicTenant";

/** Fallback quando a prefeitura não configurou uma cor. */
const DEFAULT_BRAND = "#00786f";

/**
 * Cabeçalho do portal do cidadão com a identidade da prefeitura. Também publica
 * a cor primária como custom property (`--brand`) para tematizar o portal.
 */
export function PortalHeader() {
  const { tenant } = usePublicTenant();
  const brand = tenant?.primaryColor ?? DEFAULT_BRAND;

  useEffect(() => {
    document.documentElement.style.setProperty("--brand", brand);
  }, [brand]);

  if (!tenant) return null;

  return (
    <div className="mb-4 bg-white rounded-md px-4 py-3 flex items-center gap-3">
      {tenant.logoUrl && (
        <img
          src={tenant.logoUrl}
          alt={`Brasão de ${tenant.displayName}`}
          className="w-11 h-11 object-contain shrink-0"
        />
      )}

      <div className="min-w-0">
        <p className="font-semibold text-gray-800 truncate">
          {tenant.displayName}
        </p>

        {tenant.cityName && (
          <p className="text-sm text-gray-500">
            {tenant.cityName}
            {tenant.state && ` — ${tenant.state}`}
          </p>
        )}
      </div>

      <span
        aria-hidden
        className="ml-auto w-1.5 h-11 rounded-full shrink-0"
        style={{ backgroundColor: brand }}
      />
    </div>
  );
}
