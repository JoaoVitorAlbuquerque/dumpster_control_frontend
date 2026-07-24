import z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import type { AssetCategory } from "../../../../../app/entities/AssetCategory";
import { assetCategoriesService } from "../../../../../app/services/assetCategoriesService";
import { getApiErrorMessage } from "../../../../../app/utils/getApiErrorMessage";

const schema = z.object({
  kind: z.enum(["DUMPSTER", "VEHICLE", "MACHINE", "EQUIPMENT"]),
  name: z.string().nonempty("Nome é obrigatório"),
  description: z.string().optional(),
  isActive: z.boolean().optional(),
});

type FormData = z.infer<typeof schema>;

export function useAssetCategoryFormModalController(
  onClose: () => void,
  category: AssetCategory | null,
) {
  const {
    handleSubmit: hookFormSubmit,
    register,
    control,
    formState: { errors, dirtyFields },
    setError,
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      kind: category?.kind ?? "DUMPSTER",
      name: category?.name ?? "",
      description: category?.description ?? "",
      isActive: category?.isActive ?? true,
    },
  });

  const queryClient = useQueryClient();
  const { isPending: isLoading, mutateAsync } = useMutation({
    mutationFn: async (data: FormData) => {
      if (category) {
        const patch: Record<string, unknown> = {};

        (["name", "description", "isActive"] as const).forEach((key) => {
          if (dirtyFields?.[key]) patch[key] = data[key];
        });

        return assetCategoriesService.update({ id: category.id, ...patch });
      }

      return assetCategoriesService.create(data);
    },
  });

  const handleSubmit = hookFormSubmit(async (data) => {
    try {
      await mutateAsync(data);

      queryClient.invalidateQueries({ queryKey: ["asset-categories"] });
      toast.success(
        category
          ? "Categoria atualizada com sucesso!"
          : "Categoria criada com sucesso!",
      );
      onClose();
      reset();
    } catch (error) {
      const message = getApiErrorMessage(error, "Erro ao salvar a categoria.");
      setError("root", { message });
      toast.error(message);
    }
  });

  return {
    register,
    control,
    errors,
    handleSubmit,
    isLoading,
    isEditing: !!category,
  };
}
