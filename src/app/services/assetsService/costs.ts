import type { AssetKind } from "../../entities/Asset";
import type {
  AssetCosts,
  AssetCostsRanking,
} from "../../entities/AssetCosts";
import { httpClient } from "../httpClient";

export interface AssetCostsParams {
  /** Padrão: últimos 12 meses. */
  startDate?: string;
  endDate?: string;
  bucket?: "month" | "day";
}

function clean(params: Record<string, unknown>) {
  Object.keys(params).forEach((key) => {
    if (params[key] === undefined || params[key] === "") delete params[key];
  });

  return params;
}

/** Ficha financeira de um ativo. */
export async function getAssetCosts({
  assetId,
  ...params
}: AssetCostsParams & { assetId: string }) {
  const { data } = await httpClient.get<AssetCosts>(
    `/assets/${assetId}/costs`,
    { params: clean({ ...params }) },
  );

  return data;
}

export interface AssetCostsRankingParams extends AssetCostsParams {
  kind?: AssetKind;
  categoryId?: string;
}

/** Ranking entre ativos — a tela de "consertar ou substituir". */
export async function getCostsRanking(params: AssetCostsRankingParams) {
  const { data } = await httpClient.get<AssetCostsRanking>("/assets/costs", {
    params: clean({ ...params }),
  });

  return data;
}
