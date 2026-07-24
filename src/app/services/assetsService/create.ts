import type {
  Asset,
  AssetDumpsterData,
  AssetKind,
  AssetMachineData,
  AssetStatus,
  AssetVehicleData,
} from "../../entities/Asset";
import { httpClient } from "../httpClient";

export interface CreateAssetParams {
  kind: AssetKind;
  code: string;
  name: string;
  categoryId?: string;
  status?: AssetStatus;
  latitude?: number;
  longitude?: number;
  responsibleId?: string;
  description?: string;
  vehicle?: Partial<AssetVehicleData>;
  machine?: Partial<AssetMachineData>;
  dumpster?: Partial<AssetDumpsterData>;
}

export async function create(params: CreateAssetParams) {
  const { data } = await httpClient.post<Asset>("/assets", params);

  return data;
}
