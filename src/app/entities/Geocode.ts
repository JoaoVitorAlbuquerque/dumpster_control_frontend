/**
 * O endereço é digitado pelo usuário e geocodificado pelo backend em background
 * (Mapbox). O front nunca envia coordenadas — só o endereço.
 */
export type GeocodeStatus = "PENDING" | "DONE" | "FAILED";

/** Campos preenchidos pelo worker de geocodificação. */
export interface GeocodeFields {
  /** Endereço padronizado pelo Mapbox. */
  addressFormatted?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  /** `null` quando o registro não tem endereço. */
  geocodeStatus?: GeocodeStatus | null;
  geocodeProvider?: string | null;
  /** Confiança do match (0–1). */
  geocodeRelevance?: number | null;
  geocodedAt?: string | null;
  /** Motivo da falha, quando `FAILED`. */
  geocodeError?: string | null;
  /** Se o ponto caiu dentro do polígono do município. */
  insideCity?: boolean | null;
}
