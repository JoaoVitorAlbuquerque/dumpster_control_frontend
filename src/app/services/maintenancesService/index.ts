import type {
  Maintenance,
  MaintenanceStatus,
  MaintenanceType,
} from "../../entities/Maintenance";
import { httpClient } from "../httpClient";

export interface MaintenanceFilters {
  assetId?: string;
  type?: MaintenanceType;
  status?: MaintenanceStatus;
  startDate?: string;
  /** Exclusivo. */
  endDate?: string;
  page?: number;
  limit?: number;
}

interface MaintenancesResponse {
  data: Maintenance[];
  totalCount: number;
}

function clean(params: Record<string, unknown>) {
  Object.keys(params).forEach((key) => {
    if (params[key] === undefined || params[key] === "") delete params[key];
  });

  return params;
}

async function getAll(filters: MaintenanceFilters) {
  const { data } = await httpClient.get<MaintenancesResponse>("/maintenances", {
    params: clean({ ...filters }),
  });

  return data;
}

async function getById(id: string) {
  const { data } = await httpClient.get<Maintenance>(`/maintenances/${id}`);

  return data;
}

export interface CreateMaintenanceParams {
  assetId: string;
  type: MaintenanceType;
  title: string;
  description?: string;
  scheduledFor?: string;
  planId?: string;
  serviceOrderId?: string;
  supplier?: string;
  /** Já inicia, travando o ativo em `MAINTENANCE`. Pode devolver 409. */
  startNow?: boolean;
}

async function create(params: CreateMaintenanceParams) {
  const { data } = await httpClient.post<Maintenance>("/maintenances", params);

  return data;
}

export interface UpdateMaintenanceParams {
  id: string;
  type?: MaintenanceType;
  title?: string;
  description?: string;
  scheduledFor?: string;
  supplier?: string;
  invoiceNumber?: string;
  partsCost?: number;
  laborCost?: number;
}

async function update({ id, ...params }: UpdateMaintenanceParams) {
  const { data } = await httpClient.patch<Maintenance>(
    `/maintenances/${id}`,
    params,
  );

  return data;
}

/** Trava o ativo em `MAINTENANCE`. `409` quando ele está em uso por uma OS. */
async function start(id: string) {
  const { data } = await httpClient.post<Maintenance>(
    `/maintenances/${id}/start`,
  );

  return data;
}

export interface FinishMaintenanceParams {
  id: string;
  partsCost?: number;
  laborCost?: number;
  supplier?: string;
  invoiceNumber?: string;
  /** Leitura no fechamento: atualiza o ativo e baliza a próxima preventiva. */
  meterReading?: number;
  description?: string;
  finishedAt?: string;
}

async function finish({ id, ...params }: FinishMaintenanceParams) {
  const { data } = await httpClient.post<Maintenance>(
    `/maintenances/${id}/finish`,
    params,
  );

  return data;
}

async function cancel({ id, reason }: { id: string; reason: string }) {
  const { data } = await httpClient.post<Maintenance>(
    `/maintenances/${id}/cancel`,
    { reason },
  );

  return data;
}

export const maintenancesService = {
  getAll,
  getById,
  create,
  update,
  start,
  finish,
  cancel,
};
