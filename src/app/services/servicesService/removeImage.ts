import { httpClient } from "../httpClient";

export async function removeImage(serviceId: string) {
  const { data } = await httpClient.delete(`/services/${serviceId}/image`);

  return data;
}
