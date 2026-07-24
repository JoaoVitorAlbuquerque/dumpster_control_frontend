import type { Service } from "../../entities/Service";
import { httpClient } from "../httpClient";

export async function getById(id: string) {
  const { data } = await httpClient.get<Service>(`/services/${id}`);

  return data;
}
