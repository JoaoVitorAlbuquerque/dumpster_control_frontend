import type { Role } from "../../config/roles";
import type { Workflow, WorkflowStateCategory } from "../../entities/Workflow";
import { httpClient } from "../httpClient";

export interface CreateWorkflowStateParams {
  key: string;
  name: string;
  order: number;
  isInitial?: boolean;
  isFinal?: boolean;
  category?: WorkflowStateCategory;
}

export interface CreateWorkflowTransitionParams {
  fromKey: string;
  toKey: string;
  allowedRoles?: Role[];
}

export interface CreateWorkflowParams {
  name: string;
  isDefault?: boolean;
  states: CreateWorkflowStateParams[];
  transitions: CreateWorkflowTransitionParams[];
}

export async function create(params: CreateWorkflowParams) {
  const { data } = await httpClient.post<Workflow>("/workflows", params);

  return data;
}
