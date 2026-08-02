import type { AssetKind } from "../../entities/Asset";
import type {
  MaintenanceDueItem,
  MaintenanceDueStatus,
  MaintenancePlan,
  MaintenanceType,
} from "../../entities/Maintenance";
import { httpClient } from "../httpClient";

function clean(params: Record<string, unknown>) {
  Object.keys(params).forEach((key) => {
    if (params[key] === undefined || params[key] === "") delete params[key];
  });

  return params;
}

async function getAll(filters: { assetId?: string; categoryId?: string } = {}) {
  const { data } = await httpClient.get<MaintenancePlan[]>(
    "/maintenance-plans",
    { params: clean({ ...filters }) },
  );

  return data;
}

export interface MaintenanceDueFilters {
  assetId?: string;
  categoryId?: string;
  kind?: AssetKind;
  status?: MaintenanceDueStatus;
}

/** Já vem ordenado do mais atrasado para o menos. */
async function getDue(filters: MaintenanceDueFilters = {}) {
  const { data } = await httpClient.get<MaintenanceDueItem[]>(
    "/maintenance-plans/due",
    { params: clean({ ...filters }) },
  );

  return data;
}

async function getById(id: string) {
  const { data } = await httpClient.get<MaintenancePlan>(
    `/maintenance-plans/${id}`,
  );

  return data;
}

export interface CreateMaintenancePlanParams {
  name: string;
  /** Use este **ou** `categoryId`, nunca os dois. */
  assetId?: string;
  categoryId?: string;
  type?: MaintenanceType;
  /** Ao menos um intervalo é obrigatório. */
  everyKm?: number;
  everyHours?: number;
  everyDays?: number;
  estimatedCost?: number;
  description?: string;
}

async function create(params: CreateMaintenancePlanParams) {
  const { data } = await httpClient.post<MaintenancePlan>(
    "/maintenance-plans",
    params,
  );

  return data;
}

export interface UpdateMaintenancePlanParams
  extends Partial<CreateMaintenancePlanParams> {
  id: string;
}

async function update({ id, ...params }: UpdateMaintenancePlanParams) {
  const { data } = await httpClient.patch<MaintenancePlan>(
    `/maintenance-plans/${id}`,
    params,
  );

  return data;
}

async function remove(id: string) {
  const { data } = await httpClient.delete(`/maintenance-plans/${id}`);

  return data;
}

export const maintenancePlansService = {
  getAll,
  getDue,
  getById,
  create,
  update,
  remove,
};
