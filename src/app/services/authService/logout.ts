import { httpClient } from "../httpClient";

export interface LogoutParams {
  refreshToken: string;
}

export async function logout(params: LogoutParams) {
  const { data } = await httpClient.post<{ ok: true }>("/auth/logout", params);

  return data;
}
