import z from "zod";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate, useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import { serviceOrdersService } from "../../../app/services/serviceOrdersService";
import { useServices } from "../../../app/hooks/useServices";
import { useAvailableAssets } from "../../../app/hooks/useAvailableAssets";
import { ASSET_KIND_LABELS } from "../../../app/config/assetOptions";
import { getApiErrorMessage } from "../../../app/utils/getApiErrorMessage";

const schema = z.object({
  serviceId: z.string().nonempty("Selecione o serviço"),
  requesterName: z.string().nonempty("Nome é obrigatório"),
  requesterContact: z.string().optional(),
  requesterCpf: z.string().optional(),
  requesterEmail: z.string().optional(),
  address: z.string().optional(),
  assetId: z.string().optional(),
  // Obrigatoriedade depende do serviço escolhido — validada no submit.
  activity: z.enum(["CLEANING", "TREE", "CONSTRUCTION", "GROUND"]).optional(),
  priority: z.enum(["LOW", "HIGH"]).optional(),
  description: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export const serviceOrderPriorityOptions = [
  { value: "LOW", label: "Baixa" },
  { value: "HIGH", label: "Alta" },
];

export function useServiceOrderFormController() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [searchParams] = useSearchParams();
  const { services } = useServices();

  const {
    register,
    control,
    resetField,
    setError,
    handleSubmit: hookFormSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    // Vindo da tela de um serviço (`?serviceId=`), a OS já nasce nele.
    defaultValues: { serviceId: searchParams.get("serviceId") ?? "" },
  });

  // A lista de ativos elegíveis depende do serviço escolhido.
  const serviceId = useWatch({ control, name: "serviceId" });
  const { assets, isLoading: isLoadingAssets } = useAvailableAssets(serviceId);

  const selectedService = services.find((item) => item.id === serviceId);
  const requiresActivity = selectedService?.requiresActivity ?? false;

  function handleServiceChange(value: string, onChange: (v: string) => void) {
    onChange(value);
    // O ativo antigo pode não pertencer à categoria do novo serviço.
    resetField("assetId", { defaultValue: "" });
  }

  const { isPending: isLoading, mutateAsync } = useMutation({
    mutationFn: async (data: FormData) => {
      return serviceOrdersService.create({
        serviceId: data.serviceId,
        requesterName: data.requesterName,
        requesterContact: data.requesterContact,
        requesterCpf: data.requesterCpf,
        requesterEmail: data.requesterEmail,
        address: data.address,
        assetId: data.assetId || undefined,
        // Serviços que não são de caçamba ignoram o campo no backend.
        activity: requiresActivity ? data.activity : undefined,
        priority: data.priority,
        description: data.description,
      });
    },
  });

  const handleSubmit = hookFormSubmit(async (data) => {
    // A obrigatoriedade vem do serviço escolhido, que o zod não enxerga.
    if (requiresActivity && !data.activity) {
      setError("activity", {
        message: "Informe para que a caçamba será usada",
      });
      return;
    }

    try {
      const order = await mutateAsync(data);

      queryClient.invalidateQueries({ queryKey: ["service-orders"] });
      toast.success("Ordem de serviço aberta com sucesso!");
      navigate(`/service-orders/detail/${order.id}`);
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Erro ao abrir a ordem de serviço."));
    }
  });

  const serviceOptions = services.map((service) => ({
    value: service.id,
    label: service.name,
  }));

  const assetOptions = assets.map((asset) => ({
    value: asset.id,
    label: `${asset.code} — ${asset.name} (${ASSET_KIND_LABELS[asset.kind]})`,
  }));

  return {
    register,
    control,
    errors,
    handleSubmit,
    handleServiceChange,
    isLoading,
    serviceOptions,
    assetOptions,
    isLoadingAssets,
    hasService: !!serviceId,
    requiresAsset: selectedService?.requiresAsset ?? false,
    requiresActivity,
  };
}
