import { httpClient } from "../httpClient";

/** Apaga o registro e o arquivo no S3. `409` enquanto o relatório é gerado. */
export async function remove(id: string) {
  const { data } = await httpClient.delete<{ ok: true }>(`/reports/${id}`);

  return data;
}
