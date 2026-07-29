import type { PublicServiceOrderTracking } from "../../entities/PublicServiceOrder";
import { toCoordinate } from "../../utils/toCoordinate";
import { httpClient } from "../httpClient";

export async function getServiceOrderByProtocol(protocol: string) {
  const { data } = await httpClient.get<PublicServiceOrderTracking>(
    `/public/service-orders/${protocol}`,
  );

  return {
    ...data,
    latitude: toCoordinate(data.latitude),
    longitude: toCoordinate(data.longitude),
  };
}
