import { AlertTriangle, CircleHelp, MapPin, TriangleAlert } from "lucide-react";
import type { GeocodeFields } from "../../app/entities/Geocode";
import { Spinner } from "./Spinner";

interface GeocodeStatusPanelProps extends GeocodeFields {
  /** Endereço digitado pelo usuário (preservado). */
  address?: string | null;
  /** Mensagem extra exibida no estado FAILED (ex.: como corrigir). */
  failureHint?: string;
}

/**
 * Exibe o andamento da geocodificação do endereço:
 * PENDING → "localizando endereço…" | DONE → endereço padronizado
 * | FAILED → motivo do erro.
 */
export function GeocodeStatusPanel({
  address,
  addressFormatted,
  geocodeStatus,
  geocodeError,
  insideCity,
  failureHint,
}: GeocodeStatusPanelProps) {
  // Sem endereço informado — nada a geocodificar.
  if (!address && !geocodeStatus) {
    return null;
  }

  return (
    <div className="space-y-2">
      <div>
        <p className="text-xs text-gray-500">Endereço informado</p>
        <p className="text-gray-800 font-medium">{address ?? "-"}</p>
      </div>

      {geocodeStatus === "PENDING" && (
        <div className="flex items-center gap-2 text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
          <Spinner className="w-4 h-4" />
          <span>Localizando endereço…</span>
        </div>
      )}

      {geocodeStatus === "DONE" && (
        <div className="space-y-2">
          <div className="flex items-start gap-2 text-sm text-green-800 bg-green-50 border border-green-200 rounded-lg px-3 py-2">
            <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
            <div>
              <p className="font-medium">Endereço localizado</p>
              {addressFormatted && (
                <p className="text-green-900">{addressFormatted}</p>
              )}
            </div>
          </div>

          {insideCity === false && (
            <div className="flex items-start gap-2 text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
              <TriangleAlert className="w-4 h-4 mt-0.5 shrink-0" />
              <span>
                O endereço localizado está{" "}
                <strong>fora da área de atendimento do município</strong>.
                Confira se está correto.
              </span>
            </div>
          )}

          {/*
            `null` não é "fora": significa que a prefeitura não tem limite
            geográfico configurado, então nada foi avaliado.
          */}
          {insideCity === null && (
            <div className="flex items-start gap-2 text-sm text-gray-600 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2">
              <CircleHelp className="w-4 h-4 mt-0.5 shrink-0" />
              <span>
                Não foi possível verificar se está dentro do município — a
                prefeitura ainda não configurou o limite geográfico.
              </span>
            </div>
          )}
        </div>
      )}

      {geocodeStatus === "FAILED" && (
        <div className="flex items-start gap-2 text-sm text-red-800 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
          <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
          <div>
            <p className="font-medium">Não foi possível localizar o endereço</p>
            {geocodeError && <p className="text-red-900">{geocodeError}</p>}
            {failureHint && <p className="text-red-900 mt-1">{failureHint}</p>}
          </div>
        </div>
      )}
    </div>
  );
}
