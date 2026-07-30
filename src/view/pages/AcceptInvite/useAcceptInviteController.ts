import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { useNavigate, useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import z from "zod";
import { authService } from "../../../app/services/authService";

const schema = z
  .object({
    newPassword: z.string().min(8, "A senha deve ter no mínimo 8 caracteres"),
    confirmPassword: z.string().min(8, "Confirme a senha"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "As senhas não conferem",
    path: ["confirmPassword"],
  });

type FormData = z.infer<typeof schema>;

export function useAcceptInviteController() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const token = params.get("token") ?? "";
  const form = useForm<FormData>({ resolver: zodResolver(schema) });
  const mutation = useMutation({
    mutationFn: (newPassword: string) =>
      authService.acceptInvite({ token, newPassword }),
  });

  const handleSubmit = form.handleSubmit(async ({ newPassword }) => {
    try {
      await mutation.mutateAsync(newPassword);
      toast.success("Senha definida com sucesso. Faça seu login.");
      navigate("/login");
    } catch {
      toast.error("Convite inválido, expirado ou já utilizado.");
    }
  });

  return {
    register: form.register,
    errors: form.formState.errors,
    handleSubmit,
    isLoading: mutation.isPending,
    tokenMissing: !token,
  };
}
