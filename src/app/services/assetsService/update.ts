import type {
  AssetDumpsterData,
  AssetMachineData,
  AssetStatus,
  AssetVehicleData,
} from "../../entities/Asset";
import { httpClient } from "../httpClient";

export interface UpdateAssetParams {
  id: string;
  code?: string;
  name?: string;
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

export async function update({ id, ...params }: UpdateAssetParams) {
  const { data } = await httpClient.patch(`/assets/${id}`, params);

  return data;
}
