import type { Workflow } from "../../entities/Workflow";
import { httpClient } from "../httpClient";

export async function getById(id: string) {
  const { data } = await httpClient.get<Workflow>(`/workflows/${id}`);

  return data;
}
