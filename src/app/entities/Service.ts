export interface Service {
  id: string;
  code: string;
  name: string;
  description?: string;
  /**
   * Rótulo livre de agrupamento na tela (ex.: "Limpeza urbana").
   * Não confundir com `assetCategoryId` — antigo `category`.
   */
  group?: string;
  workflowId?: string;
  /**
   * Categoria de ativo que o serviço consome. Restringe quais ativos podem ser
   * atribuídos à OS (a categoria carrega o tipo). `null` = qualquer ativo livre.
   */
  assetCategoryId?: string | null;
  /** Se `true`, a OS não avança para `IN_PROGRESS` sem ativo atribuído. */
  requiresAsset?: boolean;
  /**
   * Derivado pelo backend: `true` quando a categoria de ativo do serviço é do
   * tipo `DUMPSTER`. Quando `true`, `activity` é obrigatório ao abrir a OS.
   */
  requiresActivity?: boolean;
  /**
   * Capa do serviço: URL pública, estável e cacheável (CDN), sem expiração.
   * `undefined` quando o serviço não tem capa.
   */
  imageUrl?: string;
  allowsCitizenRequest: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}
