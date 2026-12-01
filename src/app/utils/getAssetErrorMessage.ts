import axios from "axios";
import { getApiErrorMessage } from "./getApiErrorMessage";

/** `409` = outra OS tomou o ativo; a lista de disponíveis precisa recarregar. */
export function isAssetConflictError(error: unknown): boolean {
  return axios.isAxiosError(error) && error.response?.status === 409;
}

/** A API responde em inglês; estes são os casos previstos no contrato. */
const MESSAGE_MAP: { match: string; message: string }[] = [
  {
    match: "does not belong to the category",
    message: "Este ativo não pertence à categoria exigida pelo serviço.",
  },
  {
    match: "requires an asset",
    message: "Atribua um ativo antes de iniciar a execução.",
  },
  {
    match: "no longer available",
    message: "Ativo não está mais disponível. Atualizamos a lista, escolha outro.",
  },
  {
    match: "has no asset assigned",
    message: "Esta OS não tem ativo atribuído.",
  },
  {
    match: "requires an activity",
    message: "Informe para que a caçamba será usada.",
  },
  {
    match: "reason (note) is required",
    message: "Informe o motivo do cancelamento.",
  },
];

/**
 * O 409 de divergência lista os motivos que travam a OS — a parte informativa
 * da mensagem. Um texto fixo em PT-BR jogaria isso fora, então os motivos são
 * extraídos e recolocados.
 */
const BLOCKED_PATTERN = /open divergence\(s\): ([\s\S]*?)\. Resolve them/i;

/**
 * Traduz os erros de atribuição de ativo e de transição descritos no contrato
 * da API. Cai na mensagem da própria API quando o caso não é um dos previstos.
 */
export function getAssetErrorMessage(error: unknown): string {
  const raw = getApiErrorMessage(error, "");

  const blocked = raw.match(BLOCKED_PATTERN);

  if (blocked) {
    return `A OS está travada por divergência: ${blocked[1]}. Resolva a pendência para avançar, ou cancele a OS.`;
  }

  const known = MESSAGE_MAP.find(({ match }) =>
    raw.toLowerCase().includes(match),
  );

  if (known) return known.message;

  if (axios.isAxiosError(error)) {
    if (error.response?.status === 409) {
      return "Ativo não está mais disponível. Atualizamos a lista, escolha outro.";
    }

    if (error.response?.status === 404) {
      return "Ativo não encontrado.";
    }
  }

  return raw || "Erro ao atribuir o ativo.";
}
