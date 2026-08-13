import { httpClient } from "../httpClient";

interface DownloadUrlResponse {
  downloadUrl: string;
  filename: string | null;
}

/**
 * URL pre-signed de vida curta: peça uma a cada clique, nunca guarde em estado.
 * Devolve 404 com mensagem pronta quando o relatório ainda não tem arquivo.
 */
export async function getDownloadUrl(id: string) {
  const { data } = await httpClient.get<DownloadUrlResponse>(
    `/reports/${id}/download-url`,
  );

  return data;
}
