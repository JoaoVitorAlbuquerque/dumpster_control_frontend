import type { ServiceOrderDivergence } from "../../entities/ServiceOrder";
import { httpClient } from "../httpClient";

export interface ResolveDivergenceParams {
  id: string;
  divergenceId: string;
  resolution?: string;
}

/** Destrava a OS. `409` se a divergência já tiver sido resolvida. */
export async function resolveDivergence({
  id,
  divergenceId,
  resolution,
}: ResolveDivergenceParams) {
  const { data } = await httpClient.patch<ServiceOrderDivergence>(
    `/service-orders/${id}/divergences/${divergenceId}/resolve`,
    { resolution },
  );

  return data;
}
