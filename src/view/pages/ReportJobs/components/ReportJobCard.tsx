import { Loader2, Download, Trash2 } from "lucide-react";
import { cn } from "../../../../app/utils/cn";
import { formatDate } from "../../../../app/utils/formatDate";
import {
  REPORT_STATUS_LABELS,
  REPORT_TYPE_LABELS,
} from "../../../../app/config/reportOptions";
import type { ReportJob } from "../../../../app/entities/ReportJob";

interface ReportJobCardProps {
  report: ReportJob;
  isDownloading: boolean;
  onDownload(report: ReportJob): void;
  onDelete(report: ReportJob): void;
}

export function ReportJobCard({
  report,
  isDownloading,
  onDownload,
  onDelete,
}: ReportJobCardProps) {
  const isActive =
    report.status === "PENDING" || report.status === "PROCESSING";

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
      <div className="min-w-0">
        <p className="font-semibold text-gray-800">
          {REPORT_TYPE_LABELS[report.type]}
        </p>

        <p className="text-sm text-gray-500">
          Solicitado em {formatDate(new Date(report.createdAt))}
        </p>

        {report.status === "FAILED" && report.error && (
          <p className="text-sm text-red-600 mt-1">{report.error}</p>
        )}
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <span
          className={cn(
            "inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold text-white whitespace-nowrap",
            isActive && "bg-amber-500",
            report.status === "DONE" && "bg-green-500",
            report.status === "FAILED" && "bg-red-500",
          )}
        >
          {isActive && <Loader2 className="w-3 h-3 animate-spin" />}
          {REPORT_STATUS_LABELS[report.status]}
        </span>

        {/* `hasFile` é o critério: um DONE sem arquivo não tem o que baixar. */}
        {report.hasFile && (
          <button
            type="button"
            onClick={() => onDownload(report)}
            disabled={isDownloading}
            className="flex items-center gap-1 text-teal-700 text-sm font-medium cursor-pointer disabled:opacity-50"
          >
            {isDownloading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Download className="w-4 h-4" />
            )}
            Baixar
          </button>
        )}

        <button
          type="button"
          onClick={() => onDelete(report)}
          disabled={isActive}
          className="cursor-pointer text-gray-400 hover:text-[#c92a2a] disabled:cursor-not-allowed disabled:hover:text-gray-400 disabled:opacity-50"
          title={
            isActive
              ? "Aguarde a geração terminar para excluir"
              : "Excluir relatório"
          }
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
