import type { WorkflowStateCategory } from "./Workflow";

export type ServiceOrderPriority = "LOW" | "HIGH";

export interface ServiceOrderStateSummary {
  id: string;
  name: string;
  category: WorkflowStateCategory;
  isInitial?: boolean;
  isFinal?: boolean;
  order: number;
}

export interface ServiceOrderEvent {
  id: string;
  fromState?: { id: string; name: string };
  toState: { id: string; name: string };
  note?: string;
  createdAt: string;
}

export interface ServiceOrder {
  id: string;
  service: { id: string; name: string };
  requesterName: string;
  requesterContact?: string;
  requesterCpf?: string;
  requesterEmail?: string;
  address?: string;
  latitude?: number;
  longitude?: number;
  priority?: ServiceOrderPriority;
  protocol?: string;
  description?: string;
  assignedTo?: { id: string; name: string };
  currentState: ServiceOrderStateSummary;
  completedAt?: string;
  createdAt: string;
  updatedAt: string;
  events?: ServiceOrderEvent[];
}
