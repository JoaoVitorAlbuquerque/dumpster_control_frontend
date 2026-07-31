import { Controller } from "react-hook-form";
import type { Service } from "../../../../../app/entities/Service";
import { Modal } from "../../../../components/Modal";
import { Input } from "../../../../components/Input";
import { Select } from "../../../../components/Select";
import { FormTextarea } from "../../../../components/FormTextarea";
import { Button } from "../../../../components/Button";
import { ServiceImageField } from "./ServiceImageField";
import { useServiceFormModalController } from "./useServiceFormModalController";

interface ServiceFormModalProps {
  onClose(): void;
  service: Service | null;
}

export function ServiceFormModal({ onClose, service }: ServiceFormModalProps) {
  const {
    register,
    control,
    errors,
    handleSubmit,
    isLoading,
    isEditing,
    workflowOptions,
    assetCategoryOptions,
    imageFile,
    setImageFile,
    isRemovingImage,
    setIsRemovingImage,
    currentImageUrl,
  } = useServiceFormModalController(onClose, service);

  return (
    <Modal
      title={isEditing ? "Editar serviço" : "Novo serviço"}
      open
      onClose={onClose}
    >
      <form onSubmit={handleSubmit}>
        <div className="space-y-2">
          {errors.root && (
            <p className="text-red-500 text-sm mt-1">{errors.root.message}</p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <Input
              placeholder="Código *"
              error={errors.code?.message}
              disabled={isEditing}
              {...register("code")}
            />

            <Input
              placeholder="Nome *"
              error={errors.name?.message}
              {...register("name")}
            />
          </div>

          <Input
            placeholder="Agrupamento na tela (ex.: Limpeza urbana)"
            {...register("group")}
          />

          <Controller
            control={control}
            name="assetCategoryId"
            render={({ field: { onChange, value } }) => (
              <Select
                placeholder="Categoria de ativo (qualquer um se vazio)"
                onChange={onChange}
                value={value}
                options={assetCategoryOptions}
              />
            )}
          />

          <Controller
            control={control}
            name="workflowId"
            render={({ field: { onChange, value } }) => (
              <Select
                placeholder="Workflow (padrão se vazio)"
                onChange={onChange}
                value={value}
                disabled={isEditing}
                options={workflowOptions}
              />
            )}
          />

          <FormTextarea
            label="Descrição (opcional)"
            placeholder="Digite aqui..."
            error={errors.description?.message}
            {...register("description")}
          />

          <ServiceImageField
            currentImageUrl={currentImageUrl}
            file={imageFile}
            onSelectFile={setImageFile}
            isMarkedForRemoval={isRemovingImage}
            onToggleRemoval={setIsRemovingImage}
            disabled={isLoading}
          />

          <label className="flex items-center gap-2 text-sm text-gray-700 pt-1">
            <input
              type="checkbox"
              className="w-4 h-4 accent-teal-600"
              {...register("requiresAsset")}
            />
            Exige ativo para iniciar a execução
          </label>

          <label className="flex items-center gap-2 text-sm text-gray-700">
            <input
              type="checkbox"
              className="w-4 h-4 accent-teal-600"
              {...register("allowsCitizenRequest")}
            />
            Aceita solicitação do cidadão
          </label>

          {isEditing && (
            <label className="flex items-center gap-2 text-sm text-gray-700">
              <input
                type="checkbox"
                className="w-4 h-4 accent-teal-600"
                {...register("isActive")}
              />
              Serviço ativo
            </label>
          )}
        </div>

        <div className="mt-8">
          <Button
            className="w-full"
            isLoading={isLoading}
            disabled={isLoading}
            type="submit"
          >
            {isEditing ? "Salvar" : "Criar"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
