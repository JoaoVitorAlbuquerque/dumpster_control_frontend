/**
 * Catálogo público. O backend seleciona apenas estes campos
 * (`listCitizenServices`) — não devolve `code`.
 */
export interface PublicService {
  id: string;
  name: string;
  description?: string | null;
  /** Rótulo de agrupamento na tela (antigo `category`). */
  group?: string | null;
  /** Quando `true`, o formulário deve pedir a atividade da caçamba. */
  requiresActivity?: boolean;
}
