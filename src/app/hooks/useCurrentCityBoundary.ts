import { useQuery } from "@tanstack/react-query";
import { tenantsService } from "../services/tenantsService";
import { useTenant } from "./useTenant";

/**
 * Limite geográfico da prefeitura logada, para desenhar nos mapas.
 *
 * Degrada em silêncio: `404` quando ainda não foi configurado e `403` para
 * papéis que não são SUPER_ADMIN — hoje `GET /tenants/:id/city-boundary` é o
 * único endpoint do polígono e ele é restrito.
 */
export function useCurrentCityBoundary() {
  const { tenantId } = useTenant();

  const { data } = useQuery({
    queryKey: ["tenants", tenantId, "city-boundary"],
    queryFn: () => tenantsService.getCityBoundary(tenantId!),
    enabled: !!tenantId,
    retry: false,
    staleTime: Infinity,
  });

  return { boundary: data };
}
