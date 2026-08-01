import { useRef } from "react";
import { Download, MapPinned, Trash2, Upload } from "lucide-react";
import type { CityBoundary } from "../../../../app/entities/CityBoundary";
import { Button } from "../../../components/Button";
import { Select } from "../../../components/Select";
import { Spinner } from "../../../components/Spinner";
import { formatDate } from "../../../../app/utils/formatDate";

interface CityBoundaryPanelProps {
  boundary?: CityBoundary;
  isLoading: boolean;
  uf: string;
  setUf(value: string): void;
  ibgeCode: string;
  setIbgeCode(value: string): void;
  stateOptions: { value: string; label: string }[];
  municipalityOptions: { value: string; label: string }[];
  isLoadingMunicipalities: boolean;
  onImport(): void;
  isImporting: boolean;
  onUpload(file: File): void;
  isUploading: boolean;
  onRemove(): void;
  isRemoving: boolean;
}

export function CityBoundaryPanel({
  boundary,
  isLoading,
  uf,
  setUf,
  ibgeCode,
  setIbgeCode,
  stateOptions,
  municipalityOptions,
  isLoadingMunicipalities,
  onImport,
  isImporting,
  onUpload,
  isUploading,
  onRemove,
  isRemoving,
}: CityBoundaryPanelProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const isBusy = isImporting || isUploading || isRemoving;

  return (
    <div className="bg-white rounded-xl p-4 space-y-4">
      <div>
        <h2 className="font-bold text-gray-800">Limite geográfico</h2>
        <p className="text-sm text-gray-500">
          É o polígono que decide se um endereço está dentro do município. Sem
          ele, os endereços ficam como <strong>não avaliados</strong>.
        </p>
      </div>

      {isLoading && (
        <div className="py-6 flex items-center justify-center">
          <Spinner className="w-5 h-5" />
        </div>
      )}

      {!isLoading && boundary && (
        <div className="bg-green-50 border border-green-200 rounded-lg px-3 py-2 flex items-start justify-between gap-3">
          <div className="flex items-start gap-2 text-sm text-green-900 min-w-0">
            <MapPinned className="w-4 h-4 mt-0.5 shrink-0" />
            <div className="min-w-0">
              <p className="font-medium">
                {boundary.cityName ?? "Limite configurado"}
                {boundary.state && ` — ${boundary.state}`}
              </p>
              <p className="text-xs">
                Origem: {boundary.source}
                {boundary.ibgeCode && ` · IBGE ${boundary.ibgeCode}`} ·{" "}
                {boundary.pointCount} pontos · atualizado em{" "}
                {formatDate(new Date(boundary.updatedAt))}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onRemove}
            disabled={isBusy}
            className="text-[#c92a2a] cursor-pointer disabled:opacity-50 shrink-0"
            title="Remover limite"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      )}

      {!isLoading && !boundary && (
        <p className="text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
          Nenhum limite configurado — importe a malha oficial abaixo.
        </p>
      )}

      <div className="space-y-2 pt-2 border-t border-gray-100">
        <p className="text-sm font-semibold text-gray-700">
          Importar do IBGE{" "}
          <span className="font-normal text-gray-500">· recomendado</span>
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <Select
            placeholder="UF"
            value={uf}
            onChange={setUf}
            options={stateOptions}
          />

          <Select
            placeholder={
              !uf
                ? "Escolha a UF primeiro"
                : isLoadingMunicipalities
                  ? "Carregando municípios..."
                  : "Município"
            }
            value={ibgeCode}
            onChange={setIbgeCode}
            disabled={!uf}
            options={municipalityOptions}
          />
        </div>

        <Button
          type="button"
          onClick={onImport}
          isLoading={isImporting}
          disabled={isBusy || !ibgeCode}
          className="w-full sm:w-auto"
        >
          <div className="flex items-center justify-center gap-1">
            <Download className="w-4 h-4" />
            <span>Importar limite oficial</span>
          </div>
        </Button>
      </div>

      <div className="space-y-2 pt-2 border-t border-gray-100">
        <p className="text-sm font-semibold text-gray-700">
          Enviar .geojson{" "}
          <span className="font-normal text-gray-500">
            · para limite que não é o municipal
          </span>
        </p>

        <Button
          type="button"
          variant="ghost"
          onClick={() => inputRef.current?.click()}
          isLoading={isUploading}
          disabled={isBusy}
          className="w-full sm:w-auto"
        >
          <div className="flex items-center justify-center gap-1">
            <Upload className="w-4 h-4" />
            <span>Escolher arquivo</span>
          </div>
        </Button>

        <p className="text-xs text-gray-500">
          O arquivo precisa ser um GeoJSON com Polygon/MultiPolygon em
          coordenadas geográficas (WGS84) — não em metros/UTM.
        </p>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept=".geojson,.json,application/geo+json,application/json"
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) onUpload(file);
          event.target.value = "";
        }}
      />
    </div>
  );
}
