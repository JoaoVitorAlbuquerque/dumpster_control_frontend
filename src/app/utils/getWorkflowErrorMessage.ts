import { getApiErrorMessage } from "./getApiErrorMessage";

/**
 * A API responde em inglês; estes são os casos previstos no contrato do
 * `PATCH /workflows/:id`.
 */
const MESSAGE_MAP: { match: string; message: string }[] = [
  {
    match: "must be sent together",
    message:
      "Estados e transições precisam ser enviados juntos. Revise o formulário.",
  },
  {
    match: "exactly one initial state",
    message: "O workflow deve ter exatamente um estado inicial.",
  },
  {
    match: "at least one final state",
    message: "O workflow deve ter ao menos um estado final.",
  },
  {
    match: "duplicated state key",
    message: "Há estados com a mesma chave interna.",
  },
  {
    match: "does not belong to this workflow",
    message: "Um dos estados enviados não pertence a este workflow.",
  },
  {
    match: "unknown state key",
    message: "Há uma transição apontando para um estado que não existe mais.",
  },
];

/**
 * `409` de estado em uso — a API lista os nomes, que são a parte útil da
 * mensagem: dizem quais estados precisam ser esvaziados antes.
 */
function getStatesInUseMessage(raw: string): string | undefined {
  if (!raw.toLowerCase().includes("still in use")) return undefined;

  const names = raw.split(":").slice(1).join(":").trim().replace(/\.$/, "");

  return names
    ? `Não é possível remover estados com OS abertas: ${names}. Mova ou finalize essas OS antes.`
    : "Não é possível remover estados que ainda têm OS abertas.";
}

export function getWorkflowErrorMessage(error: unknown): string {
  const raw = getApiErrorMessage(error, "");

  const statesInUse = getStatesInUseMessage(raw);
  if (statesInUse) return statesInUse;

  const known = MESSAGE_MAP.find(({ match }) =>
    raw.toLowerCase().includes(match),
  );
  if (known) return known.message;

  return raw || "Erro ao salvar o workflow.";
}
