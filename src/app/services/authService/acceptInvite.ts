import { httpClient } from "../httpClient";

export interface AcceptInviteParams {
  token: string;
  newPassword: string;
}

export async function acceptInvite(params: AcceptInviteParams) {
  const { data } = await httpClient.post<{ ok: true }>(
    "/auth/accept-invite",
    params,
  );
  return data;
}
