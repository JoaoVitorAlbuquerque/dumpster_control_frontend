import type { WorkflowStateCategory } from "./Workflow";

export interface PublicServiceOrderTimelineEntry {
  at: string;
  state: string;
  note: string | null;
}

export interface PublicServiceOrderTracking {
  protocol: string;
  service: string;
  status: string;
  statusCategory: WorkflowStateCategory;
  requesterName: string;
  address: string | null;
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
}
