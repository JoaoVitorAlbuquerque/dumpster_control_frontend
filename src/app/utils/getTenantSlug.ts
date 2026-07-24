export function getTenantSlug(): string | undefined {
  const baseDomain = import.meta.env.VITE_APP_BASE_DOMAIN;
  const host = window.location.hostname;

  if (baseDomain && host.endsWith(`.${baseDomain}`)) {
    return host.slice(0, -(`.${baseDomain}`.length));
  }

  return import.meta.env.VITE_TENANT_SLUG || undefined;
}
