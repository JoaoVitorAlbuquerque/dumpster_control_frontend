import type { ReportStatus, ReportType } from "../../entities/ReportJob";
import type { Status } from "../requestsService/getAll";
import { httpClient } from "../httpClient";

/** O 202 devolve só o essencial; o resto vem pela listagem. */
interface CreateReportJobResponse {
  id: string;
  type: ReportType;
  status: ReportStatus;
}

export interface CreateReportJobParams {
  type: ReportType;
  filters?: {
    startDate?: string;
    endDate?: string;
    status?: Status;
    ids?: string[];
  };
}

export async function create(params: CreateReportJobParams) {
  const { data } = await httpClient.post<CreateReportJobResponse>(
    "/reports",
    params,
  );

  return data;
}
