import type { AssetKind, AssetStatus, AttachmentKind } from "../entities/Asset";

export const ASSET_KIND_LABELS: Record<AssetKind, string> = {
  DUMPSTER: "Caçamba",
  VEHICLE: "Veículo",
  MACHINE: "Máquina",
  EQUIPMENT: "Equipamento",
};

export const ASSET_STATUS_LABELS: Record<AssetStatus, string> = {
  AVAILABLE: "Disponível",
  IN_USE: "Em uso",
  MAINTENANCE: "Manutenção",
  INACTIVE: "Inativo",
};

export const ATTACHMENT_KIND_LABELS: Record<AttachmentKind, string> = {
  PHOTO: "Foto",
  DOCUMENT: "Documento",
};

export const assetKindOptions = Object.entries(ASSET_KIND_LABELS).map(
  ([value, label]) => ({ value, label }),
);

export const assetStatusOptions = Object.entries(ASSET_STATUS_LABELS).map(
  ([value, label]) => ({ value, label }),
);

export const attachmentKindOptions = Object.entries(
  ATTACHMENT_KIND_LABELS,
).map(([value, label]) => ({ value, label }));
