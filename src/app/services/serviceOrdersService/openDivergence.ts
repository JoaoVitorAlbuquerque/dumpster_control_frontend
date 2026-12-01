import type { ServiceOrderDivergence } from "../../entities/ServiceOrder";
import { httpClient } from "../httpClient";

export interface OpenDivergenceParams {
  id: string;
  reason: string;
}

/** Trava a OS até ser resolvida. `400` se a OS já estiver encerrada. */
export async function openDivergence({ id, reason }: OpenDivergenceParams) {
  const { data } = await httpClient.post<ServiceOrderDivergence>(
    `/service-orders/${id}/divergences`,
    { reason },
  );

  return data;
}
