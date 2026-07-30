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
  // Obrigatoriedade depende do serviço escolhido — validada no submit.
  activity: z.enum(["CLEANING", "TREE", "CONSTRUCTION", "GROUND"]).optional(),
  description: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export function usePortalServiceOrderFormController() {
  const { serviceId } = useParams<{ serviceId: string }>();
  const navigate = useNavigate();
  const { services } = usePublicServices();

  const service = services.find((item) => item.id === serviceId);

  const requiresActivity = service?.requiresActivity ?? false;

  const {
    register,
    control,
    setError,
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
        // Serviços que não são de caçamba ignoram o campo no backend.
        activity: requiresActivity ? data.activity : undefined,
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
      const { protocol } = await mutateAsync(data);

      toast.success("Solicitação enviada com sucesso!");
      navigate(`/portal/protocolo/${protocol}`);
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Erro ao enviar a solicitação."));
    }
  });

  return {
    register,
    control,
    errors,
    handleSubmit,
    isLoading,
    serviceName: service?.name,
    requiresActivity,
  };
}
