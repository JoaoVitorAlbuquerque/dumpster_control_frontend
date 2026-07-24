import type { ReportJob, ReportType } from "../../entities/ReportJob";
import type { Status } from "../requestsService/getAll";
import { httpClient } from "../httpClient";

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
  const { data } = await httpClient.post<ReportJob>("/reports", params);

  return data;
}
