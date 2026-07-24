import type { WorkflowStateCategory } from "../entities/Workflow";

export const WORKFLOW_STATE_CATEGORY_LABELS: Record<
  WorkflowStateCategory,
  string
> = {
  OPEN: "Aberto",
  IN_PROGRESS: "Em andamento",
  DONE: "Concluído",
  CANCELLED: "Cancelado",
};

export const workflowStateCategoryOptions = Object.entries(
  WORKFLOW_STATE_CATEGORY_LABELS,
).map(([value, label]) => ({ value, label }));
