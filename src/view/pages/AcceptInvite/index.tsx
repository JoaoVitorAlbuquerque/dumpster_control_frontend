import { Input } from "../../components/Input";
import { Button } from "../../components/Button";
import { useAcceptInviteController } from "./useAcceptInviteController";

export function AcceptInvitePage() {
  const { register, handleSubmit, errors, isLoading, tokenMissing } =
    useAcceptInviteController();

  return (
    <div className="flex flex-col size-full items-center">
      <div className="w-full max-w-md border border-gray-200 px-8 py-10 rounded-lg shadow-sm">
        <header className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">
            Defina sua senha
          </h1>
          <p className="text-sm text-gray-600 mt-2">
            Conclua seu convite para acessar a plataforma.
          </p>
        </header>
        {tokenMissing ? (
          <p className="mt-8 text-center text-red-700">
            Convite inválido: token não informado.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
            <Input
              type="password"
              placeholder="Nova senha *"
              error={errors.newPassword?.message}
              {...register("newPassword")}
            />
            <Input
              type="password"
              placeholder="Confirme a senha *"
              error={errors.confirmPassword?.message}
              {...register("confirmPassword")}
            />
            <Button type="submit" isLoading={isLoading}>
              Definir senha
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}
