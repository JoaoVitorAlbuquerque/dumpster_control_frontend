import type { ReportJob } from "../../entities/ReportJob";
import { httpClient } from "../httpClient";

export async function getById(id: string) {
  const { data } = await httpClient.get<ReportJob>(`/reports/${id}`);

  return data;
}
