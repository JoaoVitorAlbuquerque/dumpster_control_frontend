import { getApiErrorMessage } from "./getApiErrorMessage";

/** A API responde em inglês; estes são os casos previstos no contrato. */
const MESSAGE_MAP: { match: string; message: string }[] = [
  {
    match: "already closed and cannot receive a divergence",
    message:
      "Esta OS já está encerrada e não aceita novas divergências.",
  },
  {
    match: "divergence is already resolved",
    message: "Esta divergência já foi resolvida.",
  },
  {
    match: "divergence not found",
    message: "Divergência não encontrada.",
  },
];

export function getDivergenceErrorMessage(
  error: unknown,
  fallback: string,
): string {
  const raw = getApiErrorMessage(error, "");
  const known = MESSAGE_MAP.find(({ match }) =>
    raw.toLowerCase().includes(match),
  );

  return known ? known.message : fallback;
}
