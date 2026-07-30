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
 * Traduz os erros de atribuição de ativo descritos no contrato da API.
 * Cai na mensagem da própria API quando o caso não é um dos previstos.
 */
export function getAssetErrorMessage(error: unknown): string {
  const raw = getApiErrorMessage(error, "");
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
