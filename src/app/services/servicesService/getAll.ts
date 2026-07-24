import type { Service } from "../../entities/Service";
import { httpClient } from "../httpClient";

export async function getAll() {
  const { data } = await httpClient.get<Service[]>("/services");

  return data;
}
