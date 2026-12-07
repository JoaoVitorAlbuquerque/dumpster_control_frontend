import { httpClient } from "../httpClient";

/**
 * PDF das OS selecionadas. A API responde 400 sem ids ou com mais de 500; esse
 * erro volta como JSON dentro do blob (ver `getBlobErrorMessage`).
 */
export async function exportSelectedPdf(ids: string[]) {
  const { data } = await httpClient.get<Blob>("/service-orders/export/pdf", {
    responseType: "blob",
    params: { ids: ids.join(",") },
  });

  return data;
}
