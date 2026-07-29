import type { Asset } from "../../entities/Asset";
import { httpClient } from "../httpClient";

/**
 * Ativos que podem atender o serviço **agora**: já filtrados pela categoria
 * exigida e por disponibilidade real (livres e não presos a outra OS aberta).
 */
export async function getAvailableAssets(serviceId: string) {
  const { data } = await httpClient.get<Asset[]>(
    `/services/${serviceId}/available-assets`,
  );

  return data;
}
