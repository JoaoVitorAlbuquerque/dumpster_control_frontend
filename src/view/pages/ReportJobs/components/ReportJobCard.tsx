import { Loader2, Download, X } from "lucide-react";
import { useReportJobStatus } from "../../../../app/hooks/useReportJobStatus";
import { cn } from "../../../../app/utils/cn";
import { formatDate } from "../../../../app/utils/formatDate";

const TYPE_LABELS = {
  REQUESTS_EXCEL: "Excel de solicitações",
  APPROVED_PDF: "PDF de aprovados",
};

const STATUS_LABELS = {
  PENDING: "Na fila",
  PROCESSING: "Processando",
  DONE: "Concluído",
  FAILED: "Falhou",
};

interface ReportJobCardProps {
  jobId: string;
  onRemove(jobId: string): void;
}

export function ReportJobCard({ jobId, onRemove }: ReportJobCardProps) {
  const { job } = useReportJobStatus(jobId);

  const status = job?.status;
  const isActive = status === "PENDING" || status === "PROCESSING";

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
      <div className="min-w-0">
        <p className="font-semibold text-gray-800">
          {job ? TYPE_LABELS[job.type] : "Carregando..."}
        </p>

        {job && (
          <p className="text-sm text-gray-500">
            Solicitado em {formatDate(new Date(job.createdAt))}
          </p>
        )}

        {status === "FAILED" && job?.error && (
          <p className="text-sm text-red-600 mt-1">{job.error}</p>
        )}
      </div>

      <div className="flex items-center gap-3 shrink-0">
        {status && (
          <span
            className={cn(
              "inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold text-white whitespace-nowrap",
              isActive && "bg-amber-500",
              status === "DONE" && "bg-green-500",
              status === "FAILED" && "bg-red-500",
            )}
          >
            {isActive && <Loader2 className="w-3 h-3 animate-spin" />}
            {STATUS_LABELS[status]}
          </span>
        )}

        {status === "DONE" && job?.downloadUrl && (
          <a
            href={job.downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-teal-700 text-sm font-medium cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Baixar
          </a>
        )}

        <button
          type="button"
          onClick={() => onRemove(jobId)}
          className="cursor-pointer text-gray-400 hover:text-gray-600"
          title="Remover da lista"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
