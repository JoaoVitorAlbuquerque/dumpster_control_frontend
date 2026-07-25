import type { ServiceOrder } from "../../entities/ServiceOrder";
import { httpClient } from "../httpClient";

export interface ServiceOrderFilters {
  serviceId?: string;
  assignedToId?: string;
}

type ServiceOrdersResponse = {
  data: ServiceOrder[];
  totalCount: number;
};

export async function getAll(
  filters: ServiceOrderFilters & { page: number; limit: number },
): Promise<ServiceOrdersResponse> {
  const params: Record<string, unknown> = {
    page: filters.page,
    limit: filters.limit,
    serviceId: filters.serviceId ?? undefined,
    assignedToId: filters.assignedToId ?? undefined,
  };

  Object.keys(params).forEach(
    (key) => params[key] === undefined && delete params[key],
  );

  const { data } = await httpClient.get<ServiceOrdersResponse>(
    "/service-orders",
    { params },
  );

  return data;
}
