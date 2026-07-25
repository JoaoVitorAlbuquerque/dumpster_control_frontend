import type { PublicServiceOrderTracking } from "../../entities/PublicServiceOrder";
import { httpClient } from "../httpClient";

export async function getServiceOrderByProtocol(protocol: string) {
  const { data } = await httpClient.get<PublicServiceOrderTracking>(
    `/public/service-orders/${protocol}`,
  );

  return data;
}
