import { httpClient } from "../httpClient";
import {
  cleanAbuseParams,
  type ServiceOrderAbuseParams,
} from "./getAbuseReport";

/** Baixa o `.xlsx` com os mesmos filtros do relatório. */
export async function exportAbuseReport(params: ServiceOrderAbuseParams) {
  const { data } = await httpClient.get<Blob>("/service-orders/abuse/export", {
    params: cleanAbuseParams(params),
    responseType: "blob",
  });

  return data;
}
