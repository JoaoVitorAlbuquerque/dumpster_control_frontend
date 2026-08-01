/**
 * Polígono que decide o `insideCity` de cada endereço geocodificado.
 * Origem `IBGE` (malha oficial importada) ou `UPLOAD` (.geojson customizado).
 */
export interface CityBoundary {
  geoJson: {
    type: string;
    features: unknown[];
  };
  cityName: string | null;
  state: string | null;
  source: string;
  ibgeCode: string | null;
  storageKey: string;
  pointCount: number;
  updatedAt: string;
}

export interface IbgeState {
  id: number;
  sigla: string;
  nome: string;
}

/** O `id` do município **é** o `ibgeCode` usado na importação. */
export interface IbgeMunicipality {
  id: number;
  nome: string;
  uf: string;
}
