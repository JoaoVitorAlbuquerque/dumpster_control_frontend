import { Controller } from "react-hook-form";
import { Input } from "../../../components/Input";
import { Select } from "../../../components/Select";
import { FormTextarea } from "../../../components/FormTextarea";
import { Button } from "../../../components/Button";
import {
  assetKindOptions,
  assetStatusOptions,
} from "../../../../app/config/assetOptions";
import type { Asset } from "../../../../app/entities/Asset";
import type { AssetCategory } from "../../../../app/entities/AssetCategory";
import { AssetKindFields } from "./AssetKindFields";
import { useAssetFormController } from "../useAssetFormController";
import { useAccountOptions } from "../../../../app/hooks/useAccountOptions";
import { ROLE_LABELS } from "../../../../app/config/roles";

interface AssetFormBodyProps {
  id: string | undefined;
  isEditing: boolean;
  asset: Asset | undefined;
  categories: AssetCategory[];
}

export function AssetFormBody({
  id,
  isEditing,
  asset,
  categories,
}: AssetFormBodyProps) {
  const { register, control, errors, handleSubmit, isLoading, kind } =
    useAssetFormController(id, isEditing, asset);
  const { accounts, isLoading: isLoadingAccounts } = useAccountOptions(
    "ASSET_RESPONSIBLE",
  );

  const categoryOptions = categories
    .filter((category) => category.kind === kind)
    .map((category) => ({
      value: category.id,
      label: category.name,
    }));

  return (
    <div className="flex justify-center">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-2xl border border-gray-300 rounded-sm"
      >
        <div className="flex flex-col items-center gap-2 bg-[#00000008] border-b border-b-gray-300 p-4 rounded-md">
          <span className="text-xl sm:text-2xl font-semibold text-center">
            {isEditing ? "Editar Ativo" : "Novo Ativo"}
          </span>
        </div>

        <div className="px-4 sm:px-6 mt-4 space-y-2 pb-2">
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <Input
              placeholder="Código *"
              error={errors.code?.message}
              {...register("code")}
            />

            <Input
              placeholder="Nome *"
              error={errors.name?.message}
              {...register("name")}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <Controller
              control={control}
              name="categoryId"
              render={({ field: { onChange, value } }) => (
                <Select
                  placeholder="Categoria"
                  onChange={onChange}
                  value={value}
                  options={categoryOptions}
                />
              )}
            />

            <Controller
              control={control}
              name="status"
              render={({ field: { onChange, value } }) => (
                <Select
                  placeholder="Status"
                  onChange={onChange}
                  value={value}
                  options={assetStatusOptions}
                />
              )}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <Input
              type="number"
              placeholder="Latitude"
              {...register("latitude")}
            />

            <Input
              type="number"
              placeholder="Longitude"
              {...register("longitude")}
            />
          </div>

          <Controller
            control={control}
            name="responsibleId"
            render={({ field: { onChange, value } }) => (
              <Select
                placeholder={
                  isLoadingAccounts
                    ? "Carregando responsáveis..."
                    : "Responsável"
                }
                onChange={onChange}
                value={value}
                disabled={isLoadingAccounts}
                options={accounts.map((account) => ({
                  value: account.id,
                  label: `${account.name} — ${ROLE_LABELS[account.role]}`,
                }))}
              />
            )}
          />

          <AssetKindFields kind={kind} register={register} />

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
            {isEditing ? "Salvar" : "Criar"}
          </Button>
        </div>
      </form>
    </div>
  );
}
