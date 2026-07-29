/**
 * Coordenadas chegam como string (Decimal do Prisma serializado em JSON).
 * Converte para number, preservando ausência como `null`.
 */
export function toCoordinate(value: unknown): number | null {
  if (value === null || value === undefined || value === "") return null;

  const parsed = Number(value);

  return Number.isNaN(parsed) ? null : parsed;
}
