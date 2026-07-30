import type { Workflow, WorkflowStateCategory } from "../../entities/Workflow";
import type { Role } from "../../config/roles";
import { httpClient } from "../httpClient";

export interface UpdateWorkflowStateParams {
  /** Estado existente a atualizar. Omitido = cria um estado novo. */
  id?: string;
  /** Referência temporária usada pelas transições do mesmo payload. */
  key: string;
  name: string;
  order: number;
  isInitial?: boolean;
  isFinal?: boolean;
  category?: WorkflowStateCategory;
}

export interface UpdateWorkflowTransitionParams {
  fromKey: string;
  toKey: string;
  allowedRoles?: Role[];
}

export interface UpdateWorkflowParams {
  id: string;
  name?: string;
  /**
   * Lista **completa** dos estados desejados — o grafo é substituído por
   * inteiro. Estados existentes omitidos são removidos. Anda junto com
   * `transitions`: enviar um sem o outro devolve 400.
   */
  states?: UpdateWorkflowStateParams[];
  transitions?: UpdateWorkflowTransitionParams[];
}

export async function update({ id, ...params }: UpdateWorkflowParams) {
  const { data } = await httpClient.patch<Workflow>(
    `/workflows/${id}`,
    params,
  );

  return data;
}
