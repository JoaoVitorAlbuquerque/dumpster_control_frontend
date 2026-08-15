import type {
  AssetEventType,
  AssetKind,
  AssetStatus,
  AttachmentKind,
} from "../entities/Asset";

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

export const ASSET_EVENT_LABELS: Record<AssetEventType, string> = {
  CREATED: "Ativo cadastrado",
  UPDATED: "Dados atualizados",
  STATUS_CHANGED: "Situação alterada",
  MOVED: "Localização atualizada",
  RESPONSIBLE_CHANGED: "Responsável alterado",
  ATTACHMENT_ADDED: "Anexo adicionado",
  ASSIGNED: "Alocado em ordem de serviço",
  RELEASED: "Liberado da ordem de serviço",
  MAINTENANCE_STARTED: "Manutenção iniciada",
  MAINTENANCE_FINISHED: "Manutenção concluída",
  FUELED: "Abastecimento registrado",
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
