import type { ServiceOrder } from "../../entities/ServiceOrder";
import { httpClient } from "../httpClient";

export interface ServiceOrderFilters {
  serviceId?: string;
  stateId?: string;
  /** UUID do operador, ou o literal `"null"` para só as OS sem operador. */
  assignedToId?: string;
  /** `YYYY-MM-DD` (horário de Brasília), inclusivo. Filtra por `createdAt`. */
  startDate?: string;
  endDate?: string;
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
    stateId: filters.stateId ?? undefined,
    assignedToId: filters.assignedToId ?? undefined,
    startDate: filters.startDate ?? undefined,
    endDate: filters.endDate ?? undefined,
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
