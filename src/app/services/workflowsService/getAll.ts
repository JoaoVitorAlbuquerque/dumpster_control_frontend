import type { Workflow } from "../../entities/Workflow";
import { httpClient } from "../httpClient";

export async function getAll() {
  const { data } = await httpClient.get<Workflow[]>("/workflows");

  return data;
}
