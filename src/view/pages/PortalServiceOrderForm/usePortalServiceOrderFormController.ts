import z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { publicPortalService } from "../../../app/services/publicPortalService";
import { usePublicServices } from "../../../app/hooks/usePublicServices";
import { getApiErrorMessage } from "../../../app/utils/getApiErrorMessage";

const schema = z.object({
  name: z.string().nonempty("Nome é obrigatório"),
  contact: z.string().optional(),
  cpf: z.string().optional(),
  email: z.string().optional(),
  address: z.string().optional(),
  latitude: z.string().optional(),
  longitude: z.string().optional(),
  description: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

function toNumber(value: string | undefined) {
  if (!value) return undefined;
  const parsed = Number(value);
  return Number.isNaN(parsed) ? undefined : parsed;
}

export function usePortalServiceOrderFormController() {
  const { serviceId } = useParams<{ serviceId: string }>();
  const navigate = useNavigate();
  const { services } = usePublicServices();

  const service = services.find((item) => item.id === serviceId);

  const {
    register,
    handleSubmit: hookFormSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const { isPending: isLoading, mutateAsync } = useMutation({
    mutationFn: async (data: FormData) => {
      return publicPortalService.createServiceOrder({
        serviceId: serviceId!,
        name: data.name,
        contact: data.contact,
        cpf: data.cpf,
        email: data.email,
        address: data.address,
        latitude: toNumber(data.latitude),
        longitude: toNumber(data.longitude),
        description: data.description,
      });
    },
  });

  const handleSubmit = hookFormSubmit(async (data) => {
    try {
      const { protocol } = await mutateAsync(data);

      toast.success("Solicitação enviada com sucesso!");
      navigate(`/portal/protocolo/${protocol}`);
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Erro ao enviar a solicitação."));
    }
  });

  return {
    register,
    errors,
    handleSubmit,
    isLoading,
    serviceName: service?.name,
  };
}
