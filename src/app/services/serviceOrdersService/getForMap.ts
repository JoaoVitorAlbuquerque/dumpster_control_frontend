import type { ServiceOrderMapPoint } from "../../entities/ServiceOrderMapPoint";
import type { WorkflowStateCategory } from "../../entities/Workflow";
import { toCoordinate } from "../../utils/toCoordinate";
import { httpClient } from "../httpClient";

export async function getForMap(categories?: WorkflowStateCategory[]) {
  const { data } = await httpClient.get<ServiceOrderMapPoint[]>(
    "/service-orders/map",
    {
      params: categories?.length
        ? { categories: categories.join(",") }
        : undefined,
    },
  );

  // lat/lng chegam como string (Decimal do Prisma serializado em JSON).
  // O backend só devolve OS geocodificadas, então as coordenadas existem.
  return data.map((point) => ({
    ...point,
    lat: toCoordinate(point.lat) ?? 0,
    lng: toCoordinate(point.lng) ?? 0,
  }));
}
