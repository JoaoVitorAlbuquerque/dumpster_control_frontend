import type { Role } from "../config/roles";

export type WorkflowStateCategory = "OPEN" | "IN_PROGRESS" | "DONE" | "CANCELLED";

export interface WorkflowState {
  id: string;
  key: string;
  name: string;
  order: number;
  isInitial?: boolean;
  isFinal?: boolean;
  category?: WorkflowStateCategory;
}

export interface WorkflowTransition {
  id: string;
  fromKey: string;
  toKey: string;
  allowedRoles?: Role[];
}

export interface Workflow {
  id: string;
  name: string;
  isDefault: boolean;
  states?: WorkflowState[];
  transitions?: WorkflowTransition[];
  createdAt: string;
  updatedAt: string;
}
