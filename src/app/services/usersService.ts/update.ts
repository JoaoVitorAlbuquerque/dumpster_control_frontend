import type { Role } from "../../config/roles";
import type { ManagedUser } from "../../entities/User";
import { httpClient } from "../httpClient";

export interface UpdateAccountParams {
  id: string;
  name?: string;
  role?: Exclude<Role, "SUPER_ADMIN">;
  isActive?: boolean;
}

export async function update({ id, ...params }: UpdateAccountParams) {
  const { data } = await httpClient.patch<ManagedUser>(
    `/accounts/${id}`,
    params,
  );
  return data;
}
