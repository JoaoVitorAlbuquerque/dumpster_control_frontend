import { AlertTriangle, CheckCircle2, TriangleAlert } from "lucide-react";
import type { ServiceOrderDivergence } from "../../../../app/entities/ServiceOrder";
import { cn } from "../../../../app/utils/cn";
import { formatDate } from "../../../../app/utils/formatDate";
import { formatHours } from "../../../../app/utils/formatHours";
import { Button } from "../../../components/Button";

interface ServiceOrderDivergencesProps {
  divergences: ServiceOrderDivergence[];
  /** Numa OS encerrada a API recusa novas divergências (400). */
  isFinished: boolean;
  onOpen(): void;
  onResolve(divergence: ServiceOrderDivergence): void;
}

export function ServiceOrderDivergences({
  divergences,
  isFinished,
  onOpen,
  onResolve,
}: ServiceOrderDivergencesProps) {
  const openCount = divergences.filter((item) => item.isOpen).length;

  return (
    <div>
      <div className="flex items-center justify-between gap-2 flex-wrap mb-2">
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-bold text-gray-800">Divergências</h2>

          {openCount > 0 && (
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-amber-100 text-amber-800">
              {openCount} em aberto
            </span>
          )}
        </div>

        {!isFinished && (
          <Button type="button" variant="ghost" onClick={onOpen}>
            <div className="flex items-center gap-1">
              <TriangleAlert className="w-4 h-4" />
              <span>Sinalizar divergência</span>
            </div>
          </Button>
        )}
      </div>

      {openCount > 0 && (
        <p className="flex items-start gap-2 text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 mb-3">
          <AlertTriangle className="w-3.5 h-3.5 mt-0.5 shrink-0" />
          <span>
            A OS não avança de status enquanto houver divergência aberta. O
            cancelamento é a exceção: ele passa e encerra as pendências.
          </span>
        </p>
      )}

      {divergences.length === 0 ? (
        <div className="bg-white rounded-xl p-4">
          <p className="text-sm text-gray-500">Nenhuma divergência registrada.</p>
        </div>
      ) : (
        <ul className="space-y-3">
          {divergences.map((divergence) => (
            <li
              key={divergence.id}
              className={cn(
                "bg-white rounded-xl p-4 space-y-2 border-l-4",
                divergence.isOpen ? "border-amber-500" : "border-green-500",
              )}
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-gray-800">{divergence.reason}</p>

                  <p className="text-xs text-gray-500 mt-1">
                    {divergence.state && `Etapa: ${divergence.state.name} · `}
                    {divergence.openedBy &&
                      `Aberta por ${divergence.openedBy.name} · `}
                    {formatDate(new Date(divergence.createdAt))}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span
                    className={cn(
                      "inline-flex items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap",
                      divergence.isOpen
                        ? "bg-amber-100 text-amber-800"
                        : "bg-green-100 text-green-700",
                    )}
                  >
                    {divergence.isOpen ? (
                      <AlertTriangle className="w-3 h-3" />
                    ) : (
                      <CheckCircle2 className="w-3 h-3" />
                    )}
                    {divergence.isOpen ? "Em aberto" : "Resolvida"}
                  </span>

                  {divergence.isOpen && (
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={() => onResolve(divergence)}
                    >
                      Resolver
                    </Button>
                  )}
                </div>
              </div>

              {/* Aberta: conta até agora. Resolvida: o tempo que ela travou. */}
              <p className="text-xs text-gray-600">
                {divergence.isOpen ? "Travada há " : "Travou por "}
                {formatHours(divergence.durationHours)}
              </p>

              {divergence.resolution && (
                <p className="text-sm text-gray-600">
                  Resolução: {divergence.resolution}
                  {divergence.resolvedBy && ` — ${divergence.resolvedBy.name}`}
                </p>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
