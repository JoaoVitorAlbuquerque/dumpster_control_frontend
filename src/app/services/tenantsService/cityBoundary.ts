import type { CityBoundary } from "../../entities/CityBoundary";
import { httpClient } from "../httpClient";
import type { UploadUrlResponse } from "./logo";

/** `404` quando a prefeitura ainda não tem limite configurado. */
export async function getCityBoundary(tenantId: string) {
  const { data } = await httpClient.get<CityBoundary>(
    `/tenants/${tenantId}/city-boundary`,
  );

  return data;
}

export interface ImportCityBoundaryParams {
  tenantId: string;
  /** Código IBGE de 7 dígitos — é o `id` do município no lookup. */
  ibgeCode: string;
}

/**
 * Caminho recomendado: a API baixa a malha oficial, valida, simplifica e ainda
 * preenche `cityName` e `state` sozinha.
 */
export async function importCityBoundaryFromIbge({
  tenantId,
  ibgeCode,
}: ImportCityBoundaryParams) {
  const { data } = await httpClient.post<CityBoundary>(
    `/tenants/${tenantId}/city-boundary/ibge`,
    { ibgeCode },
  );

  return data;
}

export async function requestCityBoundaryUploadUrl({
  tenantId,
  filename,
}: {
  tenantId: string;
  filename: string;
}) {
  const { data } = await httpClient.post<UploadUrlResponse>(
    `/tenants/${tenantId}/city-boundary/upload-url`,
    { filename },
  );

  return data;
}

export async function confirmCityBoundary({
  tenantId,
  storageKey,
}: {
  tenantId: string;
  storageKey: string;
}) {
  const { data } = await httpClient.post<CityBoundary>(
    `/tenants/${tenantId}/city-boundary`,
    { storageKey },
  );

  return data;
}

export async function removeCityBoundary(tenantId: string) {
  const { data } = await httpClient.delete(
    `/tenants/${tenantId}/city-boundary`,
  );

  return data;
}
