import type { Activity } from "../../config/activityOptions";
import type { ServiceOrder, ServiceOrderPriority } from "../../entities/ServiceOrder";
import { httpClient } from "../httpClient";

export interface CreateServiceOrderParams {
  serviceId: string;
  requesterName: string;
  requesterContact?: string;
  requesterCpf?: string;
  requesterEmail?: string;
  /**
   * Só o endereço digitado — o backend geocodifica em background.
   * Não envie coordenadas.
   */
  address?: string;
  /**
   * Opcional: pode ser atribuído depois, antes da execução. Use
   * `GET /services/:id/available-assets` para listar os elegíveis.
   */
  assetId?: string;
  /** Obrigatório quando o serviço tem `requiresActivity: true`. */
  activity?: Activity;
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
