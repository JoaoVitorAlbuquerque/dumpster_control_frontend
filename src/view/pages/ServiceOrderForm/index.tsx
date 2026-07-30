import { Controller } from "react-hook-form";
import { activityOptions } from "../../../app/config/activityOptions";
import { Input } from "../../components/Input";
import { Select } from "../../components/Select";
import { FormTextarea } from "../../components/FormTextarea";
import { Button } from "../../components/Button";
import {
  serviceOrderPriorityOptions,
  useServiceOrderFormController,
} from "./useServiceOrderFormController";

export function ServiceOrderFormPage() {
  const {
    register,
    control,
    errors,
    handleSubmit,
    handleServiceChange,
    isLoading,
    serviceOptions,
    assetOptions,
    isLoadingAssets,
    hasService,
    requiresAsset,
    requiresActivity,
  } = useServiceOrderFormController();

  return (
    <div className="flex justify-center">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-2xl border border-gray-300 rounded-sm"
      >
        <div className="flex flex-col items-center gap-2 bg-[#00000008] border-b border-b-gray-300 p-4 rounded-md">
          <span className="text-xl sm:text-2xl font-semibold text-center">
            Nova Ordem de Serviço
          </span>
        </div>

        <div className="px-4 sm:px-6 mt-4 space-y-2 pb-2">
          <Controller
            control={control}
            name="serviceId"
            render={({ field: { onChange, value } }) => (
              <Select
                placeholder="Serviço *"
                onChange={(next) => handleServiceChange(next, onChange)}
                value={value}
                error={errors.serviceId?.message}
                options={serviceOptions}
              />
            )}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <Input
              placeholder="Nome do solicitante *"
              error={errors.requesterName?.message}
              {...register("requesterName")}
            />

            <Input
              placeholder="Contato"
              {...register("requesterContact")}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <Input placeholder="CPF" {...register("requesterCpf")} />
            <Input
              placeholder="E-mail"
              type="email"
              {...register("requesterEmail")}
            />
          </div>

          <Input placeholder="Endereço" {...register("address")} />

          <p className="text-xs text-gray-500">
            Digite apenas o endereço — as coordenadas são localizadas
            automaticamente após a abertura da OS.
          </p>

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

          {hasService && (
            <>
              <Controller
                control={control}
                name="assetId"
                render={({ field: { onChange, value } }) => (
                  <Select
                    placeholder={
                      isLoadingAssets
                        ? "Carregando ativos disponíveis..."
                        : "Ativo (opcional — pode atribuir depois)"
                    }
                    onChange={onChange}
                    value={value}
                    options={assetOptions}
                  />
                )}
              />

              {!isLoadingAssets && assetOptions.length === 0 && (
                <p className="text-xs text-gray-500">
                  Nenhum ativo disponível para este serviço no momento.
                  {requiresAsset &&
                    " Este serviço exige um ativo para iniciar a execução."}
                </p>
              )}
            </>
          )}

          <Controller
            control={control}
            name="priority"
            render={({ field: { onChange, value } }) => (
              <Select
                placeholder="Prioridade"
                onChange={onChange}
                value={value}
                options={serviceOrderPriorityOptions}
              />
            )}
          />

          <FormTextarea
            label="Descrição (opcional)"
            placeholder="Digite aqui..."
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
            Abrir OS
          </Button>
        </div>
      </form>
    </div>
  );
}
