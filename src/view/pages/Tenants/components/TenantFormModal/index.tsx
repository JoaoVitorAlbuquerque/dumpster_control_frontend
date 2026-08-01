import type { Tenant } from "../../../../../app/entities/Tenant";
import { Modal } from "../../../../components/Modal";
import { Input } from "../../../../components/Input";
import { Button } from "../../../../components/Button";
import { useTenantFormModalController } from "./useTenantFormModalController";

interface TenantFormModalProps {
  onClose(): void;
  tenant: Tenant | null;
}

export function TenantFormModal({ onClose, tenant }: TenantFormModalProps) {
  const { register, errors, handleSubmit, isLoading, isEditing } =
    useTenantFormModalController(onClose, tenant);

  return (
    <Modal
      title={isEditing ? "Editar prefeitura" : "Nova prefeitura"}
      open
      onClose={onClose}
    >
      <form onSubmit={handleSubmit}>
        <div className="space-y-2">
          {errors.root && (
            <p className="text-red-500 text-sm mt-1">{errors.root.message}</p>
          )}

          <Input
            placeholder="Slug *"
            error={errors.slug?.message}
            disabled={isEditing}
            {...register("slug")}
          />

          <Input
            placeholder="Nome *"
            error={errors.name?.message}
            {...register("name")}
          />

          <Input
            placeholder="CNPJ"
            error={errors.cnpj?.message}
            {...register("cnpj")}
          />

          {isEditing && (
            <>
              <Input
                placeholder="Nome exibido no portal (se diferente)"
                error={errors.displayName?.message}
                {...register("displayName")}
              />

              <Input
                placeholder="Cor primária do portal (#RRGGBB)"
                error={errors.primaryColor?.message}
                {...register("primaryColor")}
              />
            </>
          )}

          {isEditing && (
            <label className="flex items-center gap-2 text-sm text-gray-700 pt-1">
              <input
                type="checkbox"
                className="w-4 h-4 accent-teal-600"
                {...register("isActive")}
              />
              Prefeitura ativa
            </label>
          )}

          {!isEditing && (
            <div className="pt-3 mt-3 border-t border-gray-100 space-y-2">
              <h3 className="text-sm font-semibold text-gray-700">
                Administrador inicial
              </h3>

              <Input
                placeholder="Nome do administrador *"
                error={errors.adminName?.message}
                {...register("adminName")}
              />

              <Input
                placeholder="E-mail do administrador *"
                type="email"
                error={errors.adminEmail?.message}
                {...register("adminEmail")}
              />

              <Input
                placeholder="CPF do administrador *"
                error={errors.adminCpf?.message}
                {...register("adminCpf")}
              />

              <Input
                placeholder="Senha do administrador *"
                type="password"
                error={errors.adminPassword?.message}
                {...register("adminPassword")}
              />
            </div>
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
