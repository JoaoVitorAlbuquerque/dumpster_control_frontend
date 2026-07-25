import type { Role } from "../config/roles";

export type WorkflowStateCategory = "OPEN" | "IN_PROGRESS" | "DONE" | "CANCELLED";

// A API devolve os estados/transições por ID (o `key` do DTO de criação é
// temporário, só usado pra ligar as transições na hora do POST — não volta na
// leitura).
export interface WorkflowState {
  id: string;
  name: string;
  order: number;
  isInitial?: boolean;
  isFinal?: boolean;
  category?: WorkflowStateCategory;
}

export interface WorkflowTransition {
  id: string;
  fromStateId: string;
  toStateId: string;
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
