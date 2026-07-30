import type { Role } from "../../config/roles";
import type { ManagedUser } from "../../entities/User";
import { httpClient } from "../httpClient";

export interface CreateUserParams {
  name: string;
  cpf: string;
  email: string;
  role: Exclude<Role, "SUPER_ADMIN">;
}

export async function create(params: CreateUserParams) {
  const { data } = await httpClient.post<ManagedUser>("/accounts", params);
  return data;
}
