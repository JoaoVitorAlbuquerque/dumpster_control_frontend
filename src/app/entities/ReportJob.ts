export type ReportType = "REQUESTS_EXCEL" | "APPROVED_PDF";

export type ReportStatus = "PENDING" | "PROCESSING" | "DONE" | "FAILED";

export interface ReportJob {
  id: string;
  type: ReportType;
  status: ReportStatus;
  filename?: string;
  error?: string;
  createdAt: string;
  updatedAt: string;
  downloadUrl?: string;
}
