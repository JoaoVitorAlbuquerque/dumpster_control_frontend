import { ArrowLeft } from "lucide-react";
import { Controller } from "react-hook-form";
import { Link } from "react-router-dom";
import { activityOptions } from "../../../app/config/activityOptions";
import { Input } from "../../components/Input";
import { Select } from "../../components/Select";
import { FormTextarea } from "../../components/FormTextarea";
import { Button } from "../../components/Button";
import { usePortalServiceOrderFormController } from "./usePortalServiceOrderFormController";

export function PortalServiceOrderForm() {
  const {
    register,
    control,
    errors,
    handleSubmit,
    isLoading,
    serviceName,
    requiresActivity,
  } = usePortalServiceOrderFormController();

  return (
    <div className="max-w-2xl mx-auto">
      <Link
        to="/portal"
        className="flex items-center gap-1 text-gray-600 hover:text-gray-800 text-sm mb-3"
      >
        <ArrowLeft className="w-4 h-4" />
        Voltar ao catálogo
      </Link>

      <form
        onSubmit={handleSubmit}
        className="border border-gray-300 rounded-sm"
      >
        <div className="flex flex-col items-center gap-1 bg-[#00000008] border-b border-b-gray-300 p-4 rounded-md text-center">
          <span className="text-xl sm:text-2xl font-semibold">
            Nova Solicitação
          </span>
          {serviceName && (
            <span className="text-sm text-gray-600">{serviceName}</span>
          )}
        </div>

        <div className="px-4 sm:px-6 mt-4 space-y-2 pb-2">
          <Input
            placeholder="Nome *"
            error={errors.name?.message}
            {...register("name")}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <Input placeholder="Contato" {...register("contact")} />
            <Input placeholder="CPF" {...register("cpf")} />
          </div>

          <Input placeholder="E-mail" type="email" {...register("email")} />

          {requiresActivity && (
            <Controller
              control={control}
              name="activity"
              render={({ field: { onChange, value } }) => (
                <Select
                  placeholder="Para que a caçamba será usada? *"
                  onChange={onChange}
                  value={value}
                  error={errors.activity?.message}
                  options={activityOptions}
                />
              )}
            />
          )}

          <Input placeholder="Endereço" {...register("address")} />

          <p className="text-xs text-gray-500">
            Digite apenas o endereço — nós localizamos o ponto no mapa
            automaticamente.
          </p>

          <FormTextarea
            label="Descrição (opcional)"
            placeholder="Descreva sua solicitação..."
            error={errors.description?.message}
            {...register("description")}
          />
        </div>

        <div className="mt-8 px-4 sm:px-6 pb-4">
          <Button
            className="w-full"
            isLoading={isLoading}
            disabled={isLoading}
            type="submit"
          >
            Enviar solicitação
          </Button>
        </div>
      </form>
    </div>
  );
}
