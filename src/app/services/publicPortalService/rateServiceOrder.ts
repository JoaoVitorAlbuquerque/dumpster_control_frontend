import { httpClient } from "../httpClient";

export interface RateServiceOrderParams {
  protocol: string;
  rating: number;
  comment?: string;
}

export async function rateServiceOrder({
  protocol,
  ...params
}: RateServiceOrderParams) {
  const { data } = await httpClient.post<{ ok: true }>(
    `/public/service-orders/${protocol}/rating`,
    params,
  );

  return data;
}
