import z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { serviceOrdersService } from "../../../app/services/serviceOrdersService";
import { useServices } from "../../../app/hooks/useServices";
import { getApiErrorMessage } from "../../../app/utils/getApiErrorMessage";

const schema = z.object({
  serviceId: z.string().nonempty("Selecione o serviço"),
  requesterName: z.string().nonempty("Nome é obrigatório"),
  requesterContact: z.string().optional(),
  requesterCpf: z.string().optional(),
  requesterEmail: z.string().optional(),
  address: z.string().optional(),
  latitude: z.string().optional(),
  longitude: z.string().optional(),
  priority: z.enum(["LOW", "HIGH"]).optional(),
  description: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

function toNumber(value: string | undefined) {
  if (!value) return undefined;
  const parsed = Number(value);
  return Number.isNaN(parsed) ? undefined : parsed;
}

export const serviceOrderPriorityOptions = [
  { value: "LOW", label: "Baixa" },
  { value: "HIGH", label: "Alta" },
];

export function useServiceOrderFormController() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { services } = useServices();

  const {
    register,
    control,
    handleSubmit: hookFormSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const { isPending: isLoading, mutateAsync } = useMutation({
    mutationFn: async (data: FormData) => {
      return serviceOrdersService.create({
        serviceId: data.serviceId,
        requesterName: data.requesterName,
        requesterContact: data.requesterContact,
        requesterCpf: data.requesterCpf,
        requesterEmail: data.requesterEmail,
        address: data.address,
        latitude: toNumber(data.latitude),
        longitude: toNumber(data.longitude),
        priority: data.priority,
        description: data.description,
      });
    },
  });

  const handleSubmit = hookFormSubmit(async (data) => {
    try {
      const order = await mutateAsync(data);

      queryClient.invalidateQueries({ queryKey: ["service-orders"] });
      toast.success("Ordem de serviço aberta com sucesso!");
      navigate(`/service-orders/${order.id}`);
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Erro ao abrir a ordem de serviço."));
    }
  });

  const serviceOptions = services.map((service) => ({
    value: service.id,
    label: service.name,
  }));

  return {
    register,
    control,
    errors,
    handleSubmit,
    isLoading,
    serviceOptions,
  };
}
