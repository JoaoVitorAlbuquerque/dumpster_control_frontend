import { httpClient } from "../httpClient";

export async function resendInvite(id: string) {
  const { data } = await httpClient.post<{ ok: true }>(
    `/accounts/${id}/resend-invite`,
  );
  return data;
}
