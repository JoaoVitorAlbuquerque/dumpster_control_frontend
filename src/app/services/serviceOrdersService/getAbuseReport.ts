import type { Activity } from "../../config/activityOptions";
import type { ServiceOrderAbuseReport } from "../../entities/ServiceOrderAbuse";
import type { ServiceOrderOrigin } from "../../entities/ServiceOrderAnalytics";
import { httpClient } from "../httpClient";

export interface ServiceOrderAbuseParams {
  /** Ignorado quando `startDate`/`endDate` são enviados. */
  year?: number;
  startDate?: string;
  /** Exclusivo. */
  endDate?: string;
  serviceId?: string;
  assetCategoryId?: string;
  activity?: Activity;
  origin?: ServiceOrderOrigin;
  /** Padrão `true` aqui — abrir e abandonar é padrão de abuso. */
  includeCancelled?: boolean;
  cpfThreshold?: number;
  addressThreshold?: number;
  contactThreshold?: number;
  emailThreshold?: number;
  /** Rajada: N aberturas ou mais dentro de `burstWindowHours`. */
  burstThreshold?: number;
  burstWindowHours?: number;
}

/** Remove chaves vazias para não enviar `?serviceId=` e furar a validação. */
export function cleanAbuseParams(params: ServiceOrderAbuseParams) {
  const cleaned: Record<string, unknown> = { ...params };

  Object.keys(cleaned).forEach((key) => {
    if (cleaned[key] === undefined || cleaned[key] === "") delete cleaned[key];
  });

  return cleaned;
}

export async function getAbuseReport(params: ServiceOrderAbuseParams) {
  const { data } = await httpClient.get<ServiceOrderAbuseReport>(
    "/service-orders/abuse",
    { params: cleanAbuseParams(params) },
  );

  return data;
}
