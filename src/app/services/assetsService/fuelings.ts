import type { Fueling } from "../../entities/AssetCosts";
import { httpClient } from "../httpClient";

/** Histórico, mais recente primeiro. Só `VEHICLE` e `MACHINE` — senão `400`. */
export async function getFuelings(assetId: string) {
  const { data } = await httpClient.get<Fueling[]>(
    `/assets/${assetId}/fuelings`,
  );

  return data;
}

export interface CreateFuelingParams {
  assetId: string;
  filledAt: string;
  liters: number;
  pricePerLiter: number;
  /** Obrigatório e nunca menor que a leitura atual do ativo (senão `400`). */
  meterReading: number;
  fullTank?: boolean;
  fuelType?: string;
  supplier?: string;
  driverId?: string;
  note?: string;
}

/** Não envie `totalCost`: é `liters × pricePerLiter`, feito no servidor. */
export async function createFueling({
  assetId,
  ...params
}: CreateFuelingParams) {
  const { data } = await httpClient.post<Fueling>(
    `/assets/${assetId}/fuelings`,
    params,
  );

  return data;
}

export async function removeFueling({
  assetId,
  fuelingId,
}: {
  assetId: string;
  fuelingId: string;
}) {
  const { data } = await httpClient.delete(
    `/assets/${assetId}/fuelings/${fuelingId}`,
  );

  return data;
}
