import { httpClient } from "../httpClient";

export interface ExportTodayPdfParams {
  /** Restringe o PDF a uma seleção *dentro* das OS abertas hoje. */
  ids?: string[];
  serviceId?: string;
  stateId?: string;
  /** UUID do operador, ou o literal `"null"` para só as OS sem operador. */
  assignedToId?: string;
}

/** PDF das OS abertas hoje ("Pedidos do dia"), opcionalmente estreitado. */
export async function exportTodayPdf(params: ExportTodayPdfParams = {}) {
  const { data } = await httpClient.get<Blob>("/service-orders/today/pdf", {
    responseType: "blob",
    params: {
      ids: params.ids?.length ? params.ids.join(",") : undefined,
      serviceId: params.serviceId,
      stateId: params.stateId,
      assignedToId: params.assignedToId,
    },
  });

  return data;
}
