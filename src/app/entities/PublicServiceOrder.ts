import type { Activity } from "../config/activityOptions";
import type { GeocodeFields, GeocodeStatus } from "./Geocode";
import type { WorkflowStateCategory } from "./Workflow";

export interface PublicServiceOrderTimelineEntry {
  at: string;
  state: string;
  note: string | null;
}

export interface PublicServiceOrderTracking extends GeocodeFields {
  protocol: string;
  service: string;
  status: string;
  statusCategory: WorkflowStateCategory;
  requesterName: string;
  /** O que o cidadão digitou (preservado). */
  address: string | null;
  /** Uso da caçamba. `null` em serviços que não são de caçamba. */
  activity?: Activity | null;
  scheduledFor: string | null;
  completedAt: string | null;
  rating: number | null;
  canRate: boolean;
  createdAt: string;
  timeline: PublicServiceOrderTimelineEntry[];
}

export interface CreatePublicServiceOrderResponse {
  protocol: string;
  status: string;
  address: string | null;
  geocodeStatus: GeocodeStatus | null;
}
