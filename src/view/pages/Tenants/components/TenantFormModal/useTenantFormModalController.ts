import z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import type { Tenant } from "../../../../../app/entities/Tenant";
import { tenantsService } from "../../../../../app/services/tenantsService";
import { getApiErrorMessage } from "../../../../../app/utils/getApiErrorMessage";

const schema = z.object({
  slug: z
    .string()
    .nonempty("Slug é obrigatório")
    .regex(
      /^[a-z0-9-]+$/,
      "Use apenas letras minúsculas, números e hifens",
    ),
  name: z.string().nonempty("Nome é obrigatório"),
  cnpj: z.string().optional(),
  isActive: z.boolean().optional(),
  displayName: z.string().optional(),
  primaryColor: z
    .union([
      z.string().regex(/^#[0-9a-fA-F]{6}$/, "Use o formato #RRGGBB"),
      z.literal(""),
    ])
    .optional(),
  adminName: z.string().optional(),
  adminEmail: z
    .union([z.string().email("E-mail inválido"), z.literal("")])
    .optional(),
  adminCpf: z.string().optional(),
  adminPassword: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

/** A marca é gravada dentro de `config.branding` pela API. */
function readBranding(tenant: Tenant | null) {
  const branding = (tenant?.config as
    | { branding?: { displayName?: string; primaryColor?: string } }
    | undefined)?.branding;

  return {
    displayName: branding?.displayName ?? "",
    primaryColor: branding?.primaryColor ?? "",
  };
}

export function useTenantFormModalController(
  onClose: () => void,
  tenant: Tenant | null,
) {
  const isEditing = !!tenant;

  const {
    register,
    handleSubmit: hookFormSubmit,
    formState: { errors, dirtyFields },
    setError,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      slug: tenant?.slug ?? "",
      name: tenant?.name ?? "",
      cnpj: tenant?.cnpj ?? "",
      isActive: tenant?.isActive ?? true,
      ...readBranding(tenant),
      adminName: "",
      adminEmail: "",
      adminCpf: "",
      adminPassword: "",
    },
  });

  const queryClient = useQueryClient();
  const { isPending: isLoading, mutateAsync } = useMutation({
    mutationFn: async (data: FormData) => {
      if (tenant) {
        const patch: Record<string, unknown> = {};

        (
          ["name", "cnpj", "isActive", "displayName", "primaryColor"] as const
        ).forEach((key) => {
          if (dirtyFields?.[key]) patch[key] = data[key];
        });

        return tenantsService.update({ id: tenant.id, ...patch });
      }

      return tenantsService.create({
        slug: data.slug,
        name: data.name,
        cnpj: data.cnpj || undefined,
        adminName: data.adminName ?? "",
        adminEmail: data.adminEmail ?? "",
        adminCpf: data.adminCpf ?? "",
        adminPassword: data.adminPassword ?? "",
      });
    },
  });

  const handleSubmit = hookFormSubmit(async (data) => {
    // O bloco de administrador inicial é obrigatório só na criação.
    if (!tenant) {
      const missing: Partial<Record<keyof FormData, string>> = {};
      if (!data.adminName) missing.adminName = "Nome do administrador é obrigatório";
      if (!data.adminEmail) missing.adminEmail = "E-mail do administrador é obrigatório";
      if (!data.adminCpf) missing.adminCpf = "CPF do administrador é obrigatório";
      if (!data.adminPassword || data.adminPassword.length < 8)
        missing.adminPassword = "Senha deve ter ao menos 8 caracteres";

      const entries = Object.entries(missing) as [keyof FormData, string][];
      if (entries.length > 0) {
        entries.forEach(([field, message]) => setError(field, { message }));
        return;
      }
    }

    try {
      await mutateAsync(data);

      queryClient.invalidateQueries({ queryKey: ["tenants"] });
      toast.success(
        tenant
          ? "Prefeitura atualizada com sucesso!"
          : "Prefeitura criada com sucesso!",
      );
      onClose();
    } catch (error) {
      const message = getApiErrorMessage(error, "Erro ao salvar a prefeitura.");
      setError("root", { message });
      toast.error(message);
    }
  });

  return {
    register,
    errors,
    handleSubmit,
    isLoading,
    isEditing,
  };
}
