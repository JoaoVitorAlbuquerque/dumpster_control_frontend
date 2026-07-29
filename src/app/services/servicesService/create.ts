import type { Service } from "../../entities/Service";
import { httpClient } from "../httpClient";

export interface CreateServiceParams {
  code: string;
  name: string;
  description?: string;
  /** Rótulo de agrupamento na tela (antigo `category`). */
  group?: string;
  workflowId?: string;
  assetCategoryId?: string;
  requiresAsset?: boolean;
  allowsCitizenRequest?: boolean;
}

export async function create(params: CreateServiceParams) {
  const { data } = await httpClient.post<Service>("/services", params);

  return data;
}
