import type { ServiceOrder } from "../../entities/ServiceOrder";
import { httpClient } from "../httpClient";

export async function getById(id: string) {
  const { data } = await httpClient.get<ServiceOrder>(
    `/service-orders/${id}`,
  );

  return data;
}
