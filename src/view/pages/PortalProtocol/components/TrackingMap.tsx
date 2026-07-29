import Map, { Marker } from "react-map-gl";
import "mapbox-gl/dist/mapbox-gl.css";

interface TrackingMapProps {
  latitude: number;
  longitude: number;
  title?: string | null;
}

/** Mapa somente-leitura com o ponto da solicitação. */
export function TrackingMap({ latitude, longitude, title }: TrackingMapProps) {
  const token = import.meta.env.VITE_MAPBOX_TOKEN as string;

  return (
    <div className="w-full rounded-xl overflow-hidden" style={{ height: 240 }}>
      <Map
        mapboxAccessToken={token}
        initialViewState={{ latitude, longitude, zoom: 15 }}
        mapStyle="mapbox://styles/mapbox/streets-v12"
        style={{ width: "100%", height: "100%" }}
      >
        <Marker longitude={longitude} latitude={latitude} anchor="bottom">
          <div
            style={{
              width: 18,
              height: 18,
              borderRadius: "50%",
              border: "2px solid white",
              background: "red",
              boxShadow: "0 2px 6px rgba(0,0,0,0.25)",
            }}
            title={title ?? undefined}
          />
        </Marker>
      </Map>
    </div>
  );
}
