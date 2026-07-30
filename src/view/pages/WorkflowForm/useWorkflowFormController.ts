import z from "zod";
import { useFieldArray, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import type { Workflow } from "../../../app/entities/Workflow";
import { workflowsService } from "../../../app/services/workflowsService";
import { getApiErrorMessage } from "../../../app/utils/getApiErrorMessage";
import { getWorkflowErrorMessage } from "../../../app/utils/getWorkflowErrorMessage";
import { ROLES } from "../../../app/config/roles";

// `order` não entra no formulário: vem da posição na lista (drag-and-drop).
const workflowStateSchema = z.object({
  /** Id do estado já existente na API. Vazio = estado novo. */
  stateId: z.string().optional(),
  key: z.string().nonempty("Chave é obrigatória"),
  name: z.string().nonempty("Nome é obrigatório"),
  isInitial: z.boolean().optional(),
  isFinal: z.boolean().optional(),
  category: z
    .enum(["OPEN", "IN_PROGRESS", "DONE", "CANCELLED"])
    .optional(),
});

const workflowTransitionSchema = z.object({
  fromKey: z.string().nonempty("Selecione o estado de origem"),
  toKey: z.string().nonempty("Selecione o estado de destino"),
  allowedRoles: z
    .array(z.enum([ROLES.SUPER_ADMIN, ROLES.ADMIN, ROLES.OPERATOR, ROLES.USER]))
    .optional(),
});

const schema = z
  .object({
    name: z.string().nonempty("Nome é obrigatório"),
    isDefault: z.boolean().optional(),
    states: z.array(workflowStateSchema).min(1, "Adicione ao menos um estado"),
    transitions: z.array(workflowTransitionSchema),
  })
  .superRefine((data, ctx) => {
    const stateErrors: string[] = [];

    const initialCount = data.states.filter((state) => state.isInitial).length;
    if (initialCount !== 1) {
      stateErrors.push("Deve haver exatamente um estado marcado como inicial.");
    }

    const finalCount = data.states.filter((state) => state.isFinal).length;
    if (finalCount < 1) {
      stateErrors.push("Deve haver ao menos um estado marcado como final.");
    }

    const keys = data.states.map((state) => state.key);
    if (new Set(keys).size !== keys.length) {
      stateErrors.push("As chaves dos estados devem ser únicas.");
    }

    if (stateErrors.length > 0) {
      ctx.addIssue({ code: "custom", path: ["states"], message: stateErrors.join(" ") });
    }

    data.transitions.forEach((transition, index) => {
      if (!keys.includes(transition.fromKey) || !keys.includes(transition.toKey)) {
        ctx.addIssue({
          code: "custom",
          path: ["transitions", index, "toKey"],
          message: "Transição referencia um estado que não existe no formulário.",
        });
      }
    });
  });

export type WorkflowFormData = z.infer<typeof schema>;

/**
 * Na edição, a `key` é só uma referência interna do payload: usamos o próprio
 * `id` do estado existente e geramos uma para os estados novos.
 */
function buildEditDefaults(workflow: Workflow): WorkflowFormData {
  const states = [...(workflow.states ?? [])].sort((a, b) => a.order - b.order);

  return {
    name: workflow.name,
    isDefault: workflow.isDefault,
    states: states.map((state) => ({
      stateId: state.id,
      key: state.id,
      name: state.name,
      isInitial: state.isInitial ?? false,
      isFinal: state.isFinal ?? false,
      category: state.category ?? "OPEN",
    })),
    transitions: (workflow.transitions ?? []).map((transition) => ({
      fromKey: transition.fromStateId,
      toKey: transition.toStateId,
      allowedRoles: transition.allowedRoles ?? [],
    })),
  };
}

const CREATE_DEFAULTS: WorkflowFormData = {
  name: "",
  isDefault: false,
  states: [
    {
      key: "",
      name: "",
      isInitial: true,
      isFinal: false,
      category: "OPEN",
    },
  ],
  transitions: [],
};

export function useWorkflowFormController(workflow: Workflow | null) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const isEditing = !!workflow;

  const {
    register,
    control,
    handleSubmit: hookFormSubmit,
    formState: { errors },
  } = useForm<WorkflowFormData>({
    resolver: zodResolver(schema),
    defaultValues: workflow ? buildEditDefaults(workflow) : CREATE_DEFAULTS,
  });

  const statesFieldArray = useFieldArray({ control, name: "states" });
  const transitionsFieldArray = useFieldArray({ control, name: "transitions" });

  const states = useWatch({ control, name: "states" });

  const stateKeyOptions = states
    .filter((state) => state.key)
    .map((state) => ({ value: state.key, label: state.name || state.key }));

  const { isPending: isLoading, mutateAsync } = useMutation({
    mutationFn: async (data: WorkflowFormData) => {
      // A ordem é a posição na lista, definida pelo drag-and-drop.
      const states = data.states.map((state, index) => ({
        key: state.key,
        name: state.name,
        order: index,
        isInitial: state.isInitial,
        isFinal: state.isFinal,
        category: state.category,
      }));

      const transitions = data.transitions.map((transition) => ({
        fromKey: transition.fromKey,
        toKey: transition.toKey,
        allowedRoles: transition.allowedRoles,
      }));

      if (workflow) {
        // O grafo é substituído por inteiro: states e transitions vão juntos.
        return workflowsService.update({
          id: workflow.id,
          name: data.name,
          states: data.states.map((state, index) => ({
            ...states[index],
            id: state.stateId || undefined,
          })),
          transitions,
        });
      }

      return workflowsService.create({
        name: data.name,
        isDefault: data.isDefault,
        states,
        transitions,
      });
    },
  });

  const handleSubmit = hookFormSubmit(async (data) => {
    try {
      const saved = await mutateAsync(data);

      queryClient.invalidateQueries({ queryKey: ["workflows"] });
      toast.success(
        workflow
          ? "Workflow atualizado com sucesso!"
          : "Workflow criado com sucesso!",
      );
      navigate(`/workflows/${workflow?.id ?? saved.id}`);
    } catch (error) {
      toast.error(
        workflow
          ? getWorkflowErrorMessage(error)
          : getApiErrorMessage(error, "Erro ao criar o workflow."),
      );
    }
  });

  return {
    register,
    control,
    errors,
    handleSubmit,
    isLoading,
    isEditing,
    statesFieldArray,
    transitionsFieldArray,
    stateKeyOptions,
  };
}
