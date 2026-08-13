import "mapbox-gl/dist/mapbox-gl.css";
import Map, { Layer, Marker, Popup, Source } from "react-map-gl";
import {
  WORKFLOW_STATE_CATEGORY_LABELS,
  workflowStateCategoryOptions,
} from "../../../app/config/workflowOptions";
import type { WorkflowStateCategory } from "../../../app/entities/Workflow";
import { useCurrentCityBoundary } from "../../../app/hooks/useCurrentCityBoundary";
import { cn } from "../../../app/utils/cn";
import { formatDate } from "../../../app/utils/formatDate";
import { Spinner } from "../../components/Spinner";
import { MapLegend } from "./components/MapLegend";
import { useServiceOrdersMapController } from "./useServiceOrdersMapController";

export function ServiceOrdersMapPage() {
  const {
    points,
    isLoading,
    categories,
    selected,
    setSelected,
    handleToggleCategory,
    handleOpenOrder,
    initialViewState,
  } = useServiceOrdersMapController();

  const token = import.meta.env.VITE_MAPBOX_TOKEN as string;
  // O limite vem da prefeitura (importado do IBGE), não mais de um arquivo local.
  const { boundary } = useCurrentCityBoundary();

  return (
    <div>
      <div className="mb-4 bg-white rounded-md px-4 py-3 flex flex-col gap-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h1 className="text-lg font-semibold text-gray-800">
            Mapa de Ordens de Serviço
          </h1>

          <span className="text-sm text-gray-500">
            {points.length} OS no mapa
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {workflowStateCategoryOptions.map((option) => {
            const category = option.value as WorkflowStateCategory;
            const isActive = categories.includes(category);

            return (
              <button
                key={option.value}
                type="button"
                onClick={() => handleToggleCategory(category)}
                className={cn(
                  "text-xs font-semibold px-3 py-1 rounded-full border transition-colors cursor-pointer",
                  isActive
                    ? "bg-[#00786f] text-white border-[#00786f]"
                    : "bg-white text-gray-600 border-gray-300",
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        className="relative w-full rounded-2xl overflow-hidden"
        style={{ height: 600 }}
      >
        <Map
          mapboxAccessToken={token}
          initialViewState={initialViewState}
          mapStyle="mapbox://styles/mapbox/streets-v12"
          style={{ width: "100%", height: "100%" }}
        >
          {boundary && (
            <Source
              id="city-boundary"
              type="geojson"
              data={boundary.geoJson as never}
            >
              <Layer
                id="city-boundary-fill"
                type="fill"
                paint={{ "fill-color": "#94a3b8", "fill-opacity": 0.2 }}
              />

              <Layer
                id="city-boundary-line"
                type="line"
                paint={{ "line-color": "#475569", "line-width": 2 }}
              />
            </Source>
          )}

          {points.map((point) => (
            <Marker
              key={point.id}
              longitude={point.lng}
              latitude={point.lat}
              anchor="bottom"
              onClick={(event) => {
                event.originalEvent.stopPropagation();
                setSelected(point);
              }}
            >
              <div
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: "50%",
                  border: "2px solid white",
                  background: "red",
                  boxShadow: "0 2px 6px rgba(0,0,0,0.25)",
                  cursor: "pointer",
                }}
                title={point.protocol}
              />
            </Marker>
          ))}

          {selected && (
            <Popup
              longitude={selected.lng}
              latitude={selected.lat}
              anchor="top"
              onClose={() => setSelected(null)}
              closeOnClick={false}
            >
              <div style={{ maxWidth: 240 }}>
                <div style={{ fontWeight: 700 }}>{selected.protocol}</div>

                <div style={{ fontSize: 12, marginTop: 6 }}>
                  {selected.title}
                </div>

                <div style={{ fontSize: 12, marginTop: 6 }}>
                  {selected.service.name}
                </div>

                {selected.asset && (
                  <div style={{ fontSize: 12 }}>
                    Ativo: {selected.asset.code} — {selected.asset.name}
                  </div>
                )}

                {selected.status && (
                  <div style={{ fontSize: 12 }}>Status: {selected.status}</div>
                )}

                <div style={{ fontSize: 12 }}>
                  Prioridade: {selected.priority === "HIGH" ? "Alta" : "Baixa"}
                </div>

                <div style={{ fontSize: 12 }}>
                  Aberta em: {formatDate(new Date(selected.createdAt))}
                </div>

                {selected.insideCity === false && (
                  <div style={{ fontSize: 12, color: "#b45309", marginTop: 4 }}>
                    Fora do município
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => handleOpenOrder(selected.id)}
                  className="mt-2 text-[#00786f] font-semibold cursor-pointer"
                  style={{ fontSize: 12 }}
                >
                  Ver ordem de serviço
                </button>
              </div>
            </Popup>
          )}
        </Map>

        <MapLegend />

        {isLoading && (
          <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
            <Spinner className="w-6 h-6" />
          </div>
        )}
      </div>

      {!isLoading && points.length === 0 && (
        <p className="text-center text-gray-500 py-6">
          Nenhuma OS geocodificada nas categorias selecionadas
          {categories.length > 0 && (
            <>
              {" "}
              (
              {categories
                .map((category) => WORKFLOW_STATE_CATEGORY_LABELS[category])
                .join(", ")}
              )
            </>
          )}
          .
        </p>
      )}
    </div>
  );
}
