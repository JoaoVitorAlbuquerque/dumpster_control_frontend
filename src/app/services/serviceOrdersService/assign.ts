import type { ServiceOrder } from "../../entities/ServiceOrder";
import { httpClient } from "../httpClient";

export interface AssignServiceOrderParams {
  id: string;
  assignedToId: string;
}

export async function assign({ id, assignedToId }: AssignServiceOrderParams) {
  const { data } = await httpClient.patch<ServiceOrder>(
    `/service-orders/${id}/assign`,
    { assignedToId },
  );

  return data;
}
