import type {
  ReportJob,
  ReportStatus,
  ReportType,
} from "../../entities/ReportJob";
import { httpClient } from "../httpClient";

export interface ReportFilters {
  type?: ReportType;
  status?: ReportStatus;
  page?: number;
  limit?: number;
}

interface ReportsResponse {
  data: ReportJob[];
  totalCount: number;
}

function clean(params: Record<string, unknown>) {
  Object.keys(params).forEach((key) => {
    if (params[key] === undefined || params[key] === "") delete params[key];
  });

  return params;
}

/** Já vem escopada no tenant do JWT — nada de ids guardados no cliente. */
export async function list(filters: ReportFilters = {}) {
  const { data } = await httpClient.get<ReportsResponse>("/reports", {
    params: clean({ ...filters }),
  });

  return data;
}
