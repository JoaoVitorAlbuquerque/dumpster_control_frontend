import { httpClient } from "../httpClient";
import type { Role } from "../../config/roles";

interface MeResponse {
  // id: string;
  // cpf: string;
  name: string;
  email: string;
  role: Role;
}

export async function me() {
  const { data } = await httpClient.get<MeResponse>("/accounts/me");

  return data;
}
