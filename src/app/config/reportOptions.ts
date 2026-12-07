import type { ReportStatus, ReportType } from "../entities/ReportJob";

export const REPORT_TYPE_LABELS: Record<ReportType, string> = {
  REQUESTS_EXCEL: "Excel de solicitações",
  APPROVED_PDF: "PDF de aprovados",
  SERVICE_ORDERS_PDF: "PDF de ordens de serviço",
};

export const REPORT_STATUS_LABELS: Record<ReportStatus, string> = {
  PENDING: "Na fila",
  PROCESSING: "Processando",
  DONE: "Concluído",
  FAILED: "Falhou",
};

export const reportTypeOptions = Object.entries(REPORT_TYPE_LABELS).map(
  ([value, label]) => ({ value, label }),
);

export const reportStatusOptions = Object.entries(REPORT_STATUS_LABELS).map(
  ([value, label]) => ({ value, label }),
);
