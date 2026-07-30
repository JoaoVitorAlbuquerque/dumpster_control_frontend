import type { Role } from "../../config/roles";
import type { ManagedUser } from "../../entities/User";
import { httpClient } from "../httpClient";

export interface GetUsersParams {
  search?: string;
  role?: Role;
  isActive?: boolean;
  page?: number;
  limit?: number;
}

interface GetUsersResponse {
  data: ManagedUser[];
  totalCount: number;
}

export async function getAll(params: GetUsersParams = {}) {
  const { data } = await httpClient.get<GetUsersResponse>("/accounts", {
    params,
  });
  return data;
}
