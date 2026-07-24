import type { Service } from "../../entities/Service";
import { httpClient } from "../httpClient";

export interface CreateServiceParams {
  code: string;
  name: string;
  description?: string;
  category?: string;
  workflowId?: string;
  allowsCitizenRequest?: boolean;
}

export async function create(params: CreateServiceParams) {
  const { data } = await httpClient.post<Service>("/services", params);

  return data;
}
