import type {
  IbgeMunicipality,
  IbgeState,
} from "../../entities/CityBoundary";
import { httpClient } from "../httpClient";

export async function getIbgeStates() {
  const { data } = await httpClient.get<IbgeState[]>("/tenants/ibge/states");

  return data;
}

export async function getIbgeMunicipalities(uf: string) {
  const { data } = await httpClient.get<IbgeMunicipality[]>(
    "/tenants/ibge/municipalities",
    { params: { uf } },
  );

  return data;
}
