import { ASSET_STATUS_LABELS } from "../config/assetOptions";
import type { AssetEvent, AssetStatus } from "../entities/Asset";

function read(source: Record<string, unknown> | null | undefined, key: string) {
  const value = source?.[key];

  return value === undefined || value === null ? null : String(value);
}

function statusLabel(value: string | null) {
  return value ? (ASSET_STATUS_LABELS[value as AssetStatus] ?? value) : null;
}

const currency = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

/**
 * A API grava só o `type` e os instantâneos `before`/`after` — não existe um
 * campo de descrição pronto. A frase legível é montada aqui, com cada tipo
 * lendo as chaves que ele de fato guarda.
 */
export function getAssetEventDetail(event: AssetEvent): string | null {
  switch (event.type) {
    case "STATUS_CHANGED": {
      const from = statusLabel(read(event.before, "status"));
      const to = statusLabel(read(event.after, "status"));

      if (!to) return null;

      return from ? `${from} → ${to}` : to;
    }

    case "MOVED": {
      const latitude = read(event.after, "latitude");
      const longitude = read(event.after, "longitude");

      return latitude && longitude ? `${latitude}, ${longitude}` : null;
    }

    case "ATTACHMENT_ADDED":
      return read(event.after, "filename");

    case "ASSIGNED": {
      const protocol = read(event.after, "protocol");

      return protocol ? `Protocolo ${protocol}` : null;
    }

    case "MAINTENANCE_STARTED":
      return read(event.after, "title");

    case "MAINTENANCE_FINISHED": {
      const downtime = read(event.after, "downtimeHours");
      const total = read(event.after, "totalCost");

      return [
        downtime && `${downtime}h parado`,
        total && currency.format(Number(total)),
      ]
        .filter(Boolean)
        .join(" · ") || null;
    }

    case "FUELED": {
      const liters = read(event.after, "liters");
      const total = read(event.after, "totalCost");

      return [liters && `${liters} L`, total && currency.format(Number(total))]
        .filter(Boolean)
        .join(" · ") || null;
    }

    // CREATED/UPDATED guardam o instantâneo inteiro do ativo: listar campo a
    // campo aqui viraria ruído, o próprio rótulo já diz o que aconteceu.
    default:
      return null;
  }
}
