import axios from "axios";
import { getApiErrorMessage } from "./getApiErrorMessage";

/**
 * Com `responseType: "blob"`, o 400 da API (JSON) também chega como Blob, e o
 * `getApiErrorMessage` não enxerga `message` dentro dele. Lê o texto, faz o parse
 * e cai no fallback se o corpo não for o JSON esperado.
 */
export async function getBlobErrorMessage(
  error: unknown,
  fallback?: string,
): Promise<string> {
  if (axios.isAxiosError(error) && error.response?.data instanceof Blob) {
    try {
      const body = JSON.parse(await error.response.data.text());
      const message = body?.message;

      if (Array.isArray(message)) return message.join(" ");
      if (typeof message === "string") return message;
    } catch {
      // Corpo que não é JSON: usa o fallback abaixo.
    }

    return fallback ?? getApiErrorMessage(null);
  }

  return getApiErrorMessage(error, fallback);
}
