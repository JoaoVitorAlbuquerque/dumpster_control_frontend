import z from "zod";
import { useFieldArray, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { workflowsService } from "../../../app/services/workflowsService";
import { getApiErrorMessage } from "../../../app/utils/getApiErrorMessage";
import { ROLES } from "../../../app/config/roles";

const workflowStateSchema = z.object({
  key: z.string().nonempty("Chave é obrigatória"),
  name: z.string().nonempty("Nome é obrigatório"),
  order: z.string().nonempty("Ordem é obrigatória"),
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

export function useWorkflowFormController() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const {
    register,
    control,
    handleSubmit: hookFormSubmit,
    formState: { errors },
  } = useForm<WorkflowFormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      isDefault: false,
      states: [
        {
          key: "",
          name: "",
          order: "0",
          isInitial: true,
          isFinal: false,
          category: "OPEN",
        },
      ],
      transitions: [],
    },
  });

  const statesFieldArray = useFieldArray({ control, name: "states" });
  const transitionsFieldArray = useFieldArray({ control, name: "transitions" });

  const states = useWatch({ control, name: "states" });

  const stateKeyOptions = states
    .filter((state) => state.key)
    .map((state) => ({ value: state.key, label: state.name || state.key }));

  const { isPending: isLoading, mutateAsync } = useMutation({
    mutationFn: async (data: WorkflowFormData) => {
      return workflowsService.create({
        name: data.name,
        isDefault: data.isDefault,
        states: data.states.map((state) => ({
          key: state.key,
          name: state.name,
          order: Number(state.order),
          isInitial: state.isInitial,
          isFinal: state.isFinal,
          category: state.category,
        })),
        transitions: data.transitions.map((transition) => ({
          fromKey: transition.fromKey,
          toKey: transition.toKey,
          allowedRoles: transition.allowedRoles,
        })),
      });
    },
  });

  const handleSubmit = hookFormSubmit(async (data) => {
    try {
      const workflow = await mutateAsync(data);

      queryClient.invalidateQueries({ queryKey: ["workflows"] });
      toast.success("Workflow criado com sucesso!");
      navigate(`/workflows/${workflow.id}`);
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Erro ao criar o workflow."));
    }
  });

  return {
    register,
    control,
    errors,
    handleSubmit,
    isLoading,
    statesFieldArray,
    transitionsFieldArray,
    stateKeyOptions,
  };
}
