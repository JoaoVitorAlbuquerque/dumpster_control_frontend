import type { AssetCategory } from "./AssetCategory";

export type AssetKind = "DUMPSTER" | "VEHICLE" | "MACHINE" | "EQUIPMENT";

export type AssetStatus = "AVAILABLE" | "IN_USE" | "MAINTENANCE" | "INACTIVE";

export type AttachmentKind = "PHOTO" | "DOCUMENT";

export interface AssetVehicleData {
  plate: string;
  brand: string;
  model: string;
  year: number;
  fuelType: string;
  odometer: number;
}

export interface AssetMachineData {
  manufacturer: string;
  serialNumber: string;
  hourMeter: number;
}

export interface AssetDumpsterData {
  capacityM3: number;
  sizeLabel: string;
}

export interface Asset {
  id: string;
  kind: AssetKind;
  code: string;
  name: string;
  categoryId?: string;
  category?: AssetCategory;
  status: AssetStatus;
  latitude?: number;
  longitude?: number;
  responsibleId?: string;
  responsible?: {
    id: string;
    name: string;
    role: "ADMIN" | "OPERATOR";
  } | null;
  description?: string;
  vehicle?: AssetVehicleData;
  machine?: AssetMachineData;
  dumpster?: AssetDumpsterData;
  createdAt: string;
  updatedAt: string;
}

export interface AssetAttachment {
  id: string;
  kind: AttachmentKind;
  filename: string;
  contentType: string;
  size?: number;
  downloadUrl?: string;
  createdAt: string;
}

export type AssetEventType =
  | "CREATED"
  | "UPDATED"
  | "STATUS_CHANGED"
  | "MOVED"
  | "RESPONSIBLE_CHANGED"
  | "ATTACHMENT_ADDED"
  | "ASSIGNED"
  | "RELEASED"
  | "MAINTENANCE_STARTED"
  | "MAINTENANCE_FINISHED"
  | "FUELED";

export interface AssetEvent {
  id: string;
  type: AssetEventType;
  actorAccountId?: string | null;
  note?: string | null;
  /** Instantâneo antes/depois; o conteúdo varia conforme o `type`. */
  before?: Record<string, unknown> | null;
  after?: Record<string, unknown> | null;
  createdAt: string;
}
