import { Controller } from "react-hook-form";
import type { AssetCategory } from "../../../../../app/entities/AssetCategory";
import { assetKindOptions } from "../../../../../app/config/assetOptions";
import { Modal } from "../../../../components/Modal";
import { Input } from "../../../../components/Input";
import { Select } from "../../../../components/Select";
import { FormTextarea } from "../../../../components/FormTextarea";
import { Button } from "../../../../components/Button";
import { useAssetCategoryFormModalController } from "./useAssetCategoryFormModalController";

interface AssetCategoryFormModalProps {
  onClose(): void;
  category: AssetCategory | null;
}

export function AssetCategoryFormModal({
  onClose,
  category,
}: AssetCategoryFormModalProps) {
  const { register, control, errors, handleSubmit, isLoading, isEditing } =
    useAssetCategoryFormModalController(onClose, category);

  return (
    <Modal
      title={category ? "Editar categoria" : "Nova categoria"}
      open
      onClose={onClose}
    >
      <form onSubmit={handleSubmit}>
        <div className="space-y-2">
          {errors.root && (
            <p className="text-red-500 text-sm mt-1">{errors.root.message}</p>
          )}

          <Controller
            control={control}
            name="kind"
            render={({ field: { onChange, value } }) => (
              <Select
                placeholder="Tipo *"
                onChange={onChange}
                value={value}
                error={errors.kind?.message}
                disabled={isEditing}
                options={assetKindOptions}
              />
            )}
          />

          <Input
            placeholder="Nome *"
            error={errors.name?.message}
            {...register("name")}
          />

          <FormTextarea
            label="Descrição (opcional)"
            placeholder="Digite aqui..."
            error={errors.description?.message}
            {...register("description")}
          />

          {isEditing && (
            <label className="flex items-center gap-2 text-sm text-gray-700 pt-1">
              <input
                type="checkbox"
                className="w-4 h-4 accent-teal-600"
                {...register("isActive")}
              />
              Categoria ativa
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
            {category ? "Salvar" : "Criar"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
