import type { ServiceOrder } from "../../entities/ServiceOrder";
import { httpClient } from "../httpClient";

export interface TransitionServiceOrderParams {
  id: string;
  toStateId: string;
  note?: string;
}

export async function transition({
  id,
  ...params
}: TransitionServiceOrderParams) {
  const { data } = await httpClient.patch<ServiceOrder>(
    `/service-orders/${id}/transition`,
    params,
  );

  return data;
}
