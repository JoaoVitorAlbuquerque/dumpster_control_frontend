import type { PublicService } from "../../entities/PublicService";
import { httpClient } from "../httpClient";

export async function getServices() {
  const { data } = await httpClient.get<PublicService[]>("/public/services");

  return data;
}
