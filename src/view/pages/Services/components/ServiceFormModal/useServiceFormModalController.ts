import z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import type { Service } from "../../../../../app/entities/Service";
import { servicesService } from "../../../../../app/services/servicesService";
import { useWorkflows } from "../../../../../app/hooks/useWorkflows";
import { getApiErrorMessage } from "../../../../../app/utils/getApiErrorMessage";

const schema = z.object({
  code: z.string().nonempty("Código é obrigatório"),
  name: z.string().nonempty("Nome é obrigatório"),
  description: z.string().optional(),
  category: z.string().optional(),
  workflowId: z.string().optional(),
  allowsCitizenRequest: z.boolean().optional(),
  isActive: z.boolean().optional(),
});

type FormData = z.infer<typeof schema>;

export function useServiceFormModalController(
  onClose: () => void,
  service: Service | null,
) {
  const isEditing = !!service;
  const { workflows } = useWorkflows();

  const {
    register,
    control,
    handleSubmit: hookFormSubmit,
    formState: { errors, dirtyFields },
    setError,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      code: service?.code ?? "",
      name: service?.name ?? "",
      description: service?.description ?? "",
      category: service?.category ?? "",
      workflowId: service?.workflowId ?? "",
      allowsCitizenRequest: service?.allowsCitizenRequest ?? false,
      isActive: service?.isActive ?? true,
    },
  });

  const queryClient = useQueryClient();
  const { isPending: isLoading, mutateAsync } = useMutation({
    mutationFn: async (data: FormData) => {
      if (service) {
        const patch: Record<string, unknown> = {};

        (
          [
            "name",
            "description",
            "category",
            "allowsCitizenRequest",
            "isActive",
          ] as const
        ).forEach((key) => {
          if (dirtyFields?.[key]) patch[key] = data[key];
        });

        return servicesService.update({ id: service.id, ...patch });
      }

      return servicesService.create({
        code: data.code,
        name: data.name,
        description: data.description,
        category: data.category,
        workflowId: data.workflowId || undefined,
        allowsCitizenRequest: data.allowsCitizenRequest,
      });
    },
  });

  const handleSubmit = hookFormSubmit(async (data) => {
    try {
      await mutateAsync(data);

      queryClient.invalidateQueries({ queryKey: ["services"] });
      toast.success(
        service
          ? "Serviço atualizado com sucesso!"
          : "Serviço criado com sucesso!",
      );
      onClose();
    } catch (error) {
      const message = getApiErrorMessage(error, "Erro ao salvar o serviço.");
      setError("root", { message });
      toast.error(message);
    }
  });

  const workflowOptions = workflows.map((workflow) => ({
    value: workflow.id,
    label: workflow.isDefault ? `${workflow.name} (padrão)` : workflow.name,
  }));

  return {
    register,
    control,
    errors,
    handleSubmit,
    isLoading,
    isEditing,
    workflowOptions,
  };
}
