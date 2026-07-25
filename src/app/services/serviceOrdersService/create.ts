import type { ServiceOrder, ServiceOrderPriority } from "../../entities/ServiceOrder";
import { httpClient } from "../httpClient";

export interface CreateServiceOrderParams {
  serviceId: string;
  requesterName: string;
  requesterContact?: string;
  requesterCpf?: string;
  requesterEmail?: string;
  address?: string;
  latitude?: number;
  longitude?: number;
  priority?: ServiceOrderPriority;
  description?: string;
}

export async function create(params: CreateServiceOrderParams) {
  const { data } = await httpClient.post<ServiceOrder>(
    "/service-orders",
    params,
  );

  return data;
}
