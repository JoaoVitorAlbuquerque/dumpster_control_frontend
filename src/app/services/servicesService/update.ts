import { httpClient } from "../httpClient";

export interface UpdateServiceParams {
  id: string;
  name?: string;
  description?: string;
  category?: string;
  allowsCitizenRequest?: boolean;
  isActive?: boolean;
}

export async function update({ id, ...params }: UpdateServiceParams) {
  const { data } = await httpClient.patch(`/services/${id}`, params);

  return data;
}
