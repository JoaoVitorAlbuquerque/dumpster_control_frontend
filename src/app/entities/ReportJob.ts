export type ReportType =
  | "REQUESTS_EXCEL"
  | "APPROVED_PDF"
  | "SERVICE_ORDERS_PDF";

export type ReportStatus = "PENDING" | "PROCESSING" | "DONE" | "FAILED";

export interface ReportJob {
  id: string;
  type: ReportType;
  status: ReportStatus;
  filename?: string | null;
  error?: string | null;
  /** Se existe arquivo no S3. Único critério válido para habilitar o download. */
  hasFile: boolean;
  requestedById?: string | null;
  filters?: Record<string, unknown> | null;
  createdAt: string;
  updatedAt: string;
  /** Só vem em `GET /reports/:id`; a listagem nunca traz URL assinada. */
  downloadUrl?: string;
}
