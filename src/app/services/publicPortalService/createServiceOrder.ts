import type { CreatePublicServiceOrderResponse } from "../../entities/PublicServiceOrder";
import { httpClient } from "../httpClient";

export interface CreatePublicServiceOrderParams {
  serviceId: string;
  name: string;
  contact?: string;
  cpf?: string;
  email?: string;
  /**
   * Só o endereço digitado — o backend geocodifica em background.
   * Não envie coordenadas.
   */
  address?: string;
  description?: string;
}

export async function createServiceOrder(
  params: CreatePublicServiceOrderParams,
) {
  const { data } = await httpClient.post<CreatePublicServiceOrderResponse>(
    "/public/service-orders",
    params,
  );

  return data;
}
