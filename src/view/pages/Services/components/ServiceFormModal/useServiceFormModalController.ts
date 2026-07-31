import z from "zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import type { Service } from "../../../../../app/entities/Service";
import { servicesService } from "../../../../../app/services/servicesService";
import { useWorkflows } from "../../../../../app/hooks/useWorkflows";
import { useAssetCategories } from "../../../../../app/hooks/useAssetCategories";
import { useServiceImageUpload } from "../../../../../app/hooks/useServiceImageUpload";
import { ASSET_KIND_LABELS } from "../../../../../app/config/assetOptions";
import { getApiErrorMessage } from "../../../../../app/utils/getApiErrorMessage";

const schema = z.object({
  code: z.string().nonempty("Código é obrigatório"),
  name: z.string().nonempty("Nome é obrigatório"),
  description: z.string().optional(),
  group: z.string().optional(),
  workflowId: z.string().optional(),
  assetCategoryId: z.string().optional(),
  requiresAsset: z.boolean().optional(),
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
  const { categories } = useAssetCategories();

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [isRemovingImage, setIsRemovingImage] = useState(false);
  const { uploadImage, removeImage, isUploading, isRemoving } =
    useServiceImageUpload();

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
      group: service?.group ?? "",
      workflowId: service?.workflowId ?? "",
      assetCategoryId: service?.assetCategoryId ?? "",
      requiresAsset: service?.requiresAsset ?? false,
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
            "group",
            "requiresAsset",
            "allowsCitizenRequest",
            "isActive",
          ] as const
        ).forEach((key) => {
          if (dirtyFields?.[key]) patch[key] = data[key];
        });

        // Só vai no PATCH quando escolhida — a API espera um UUID válido.
        if (dirtyFields?.assetCategoryId && data.assetCategoryId) {
          patch.assetCategoryId = data.assetCategoryId;
        }

        return servicesService.update({ id: service.id, ...patch });
      }

      return servicesService.create({
        code: data.code,
        name: data.name,
        description: data.description,
        group: data.group,
        workflowId: data.workflowId || undefined,
        assetCategoryId: data.assetCategoryId || undefined,
        requiresAsset: data.requiresAsset,
        allowsCitizenRequest: data.allowsCitizenRequest,
      });
    },
  });

  /**
   * A capa vive em `/services/:id/image`, então só pode ser enviada depois que
   * o serviço existe. Falhar aqui não desfaz o serviço salvo — avisamos e
   * seguimos, para o usuário poder tentar de novo pela edição.
   */
  async function saveImage(serviceId: string) {
    try {
      if (isRemovingImage) {
        await removeImage(serviceId);
        return;
      }

      if (imageFile) await uploadImage({ serviceId, file: imageFile });
    } catch (error) {
      toast.error(
        getApiErrorMessage(error, "O serviço foi salvo, mas a imagem falhou."),
      );
    }
  }

  const handleSubmit = hookFormSubmit(async (data) => {
    try {
      const saved = await mutateAsync(data);

      if (imageFile || isRemovingImage) {
        await saveImage(service?.id ?? saved.id);
      }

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

  // A categoria carrega o tipo, então mostramos os dois no rótulo.
  const assetCategoryOptions = categories.map((category) => ({
    value: category.id,
    label: `${category.name} (${ASSET_KIND_LABELS[category.kind]})`,
  }));

  return {
    register,
    control,
    errors,
    handleSubmit,
    isLoading: isLoading || isUploading || isRemoving,
    isEditing,
    workflowOptions,
    assetCategoryOptions,
    imageFile,
    setImageFile,
    isRemovingImage,
    setIsRemovingImage,
    currentImageUrl: service?.imageUrl,
  };
}
