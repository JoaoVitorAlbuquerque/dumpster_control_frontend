import { PlusIcon, Settings } from "lucide-react";
import { Button } from "../../components/Button";
import { Spinner } from "../../components/Spinner";
import { SquarePenIcon } from "../../components/icons/SquarePenIcon";
import { TrashIcon } from "../../components/icons/TrashIcon";
import { cn } from "../../../app/utils/cn";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/Table";
import { TenantFormModal } from "./components/TenantFormModal";
import { DeactivateTenantModal } from "./modals/DeactivateTenantModal";
import { useTenantsPageController } from "./useTenantsPageController";

export function TenantsPage() {
  const {
    tenants,
    isLoading,
    isFormModalOpen,
    tenantBeingEdited,
    tenantBeingDeactivated,
    handleOpenCreateModal,
    handleOpenDetail,
    handleOpenEditModal,
    handleCloseFormModal,
    handleOpenDeactivateModal,
    handleCloseDeactivateModal,
  } = useTenantsPageController();

  return (
    <div>
      <div className="mb-4 bg-white flex flex-col sm:flex-row sm:items-center justify-between rounded-md px-4 py-3 gap-3">
        <h1 className="text-lg font-semibold text-gray-800">Prefeituras</h1>

        <Button
          type="button"
          onClick={handleOpenCreateModal}
          className="w-full sm:w-auto"
        >
          <div className="flex items-center justify-center gap-1">
            <PlusIcon className="w-4 h-4" />
            <span>Nova prefeitura</span>
          </div>
        </Button>
      </div>

      <div className="bg-[#f1f3f5] rounded-2xl w-full px-4 pb-4">
        <div className="hidden md:block">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Slug</TableHead>
                <TableHead>Nome</TableHead>
                <TableHead>CNPJ</TableHead>
                <TableHead>Limite</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Ações</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {tenants.map((tenant) => (
                <TableRow key={tenant.id}>
                  <TableCell className="font-medium">{tenant.slug}</TableCell>
                  <TableCell>{tenant.name}</TableCell>
                  <TableCell>{tenant.cnpj || "-"}</TableCell>
                  <TableCell>
                    <span
                      className={cn(
                        "text-xs font-semibold",
                        tenant.hasCityBoundary
                          ? "text-green-600"
                          : "text-amber-600",
                      )}
                    >
                      {tenant.hasCityBoundary ? "Configurado" : "Pendente"}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span
                      className={cn(
                        "text-xs font-semibold",
                        tenant.isActive === false
                          ? "text-red-600"
                          : "text-green-600",
                      )}
                    >
                      {tenant.isActive === false ? "Inativo" : "Ativo"}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleOpenDetail(tenant)}
                        className="cursor-pointer text-[#00786f]"
                        title="Logo e limite geográfico"
                      >
                        <Settings className="w-5 h-5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleOpenEditModal(tenant)}
                        className="cursor-pointer"
                      >
                        <SquarePenIcon className="text-[#00786f]" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleOpenDeactivateModal(tenant)}
                        className="cursor-pointer"
                      >
                        <TrashIcon className="w-6 h-6 text-[#c92a2a]" />
                      </button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="md:hidden space-y-3 pt-3">
          {tenants.map((tenant) => (
            <div
              key={tenant.id}
              className="bg-white rounded-xl p-4 shadow-sm space-y-2"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-semibold text-gray-800">{tenant.name}</p>
                  <p className="text-sm text-gray-500">{tenant.slug}</p>
                </div>

                <span
                  className={cn(
                    "text-xs font-semibold",
                    tenant.isActive === false
                      ? "text-red-600"
                      : "text-green-600",
                  )}
                >
                  {tenant.isActive === false ? "Inativo" : "Ativo"}
                </span>
              </div>

              <p className="text-sm text-gray-600">
                CNPJ: {tenant.cnpj || "-"} · Limite:{" "}
                {tenant.hasCityBoundary ? "configurado" : "pendente"}
              </p>

              <div className="flex items-center gap-4 pt-2 border-t border-gray-100 mt-2 flex-wrap">
                <button
                  type="button"
                  onClick={() => handleOpenDetail(tenant)}
                  className="cursor-pointer flex items-center gap-1 text-[#00786f] text-sm"
                >
                  <Settings className="w-4 h-4" /> Configurar
                </button>

                <button
                  type="button"
                  onClick={() => handleOpenEditModal(tenant)}
                  className="cursor-pointer flex items-center gap-1 text-[#00786f] text-sm"
                >
                  <SquarePenIcon className="w-4 h-4" /> Editar
                </button>

                <button
                  type="button"
                  onClick={() => handleOpenDeactivateModal(tenant)}
                  className="cursor-pointer flex items-center gap-1 text-[#c92a2a] text-sm"
                >
                  <TrashIcon className="w-4 h-4" /> Desativar
                </button>
              </div>
            </div>
          ))}
        </div>

        {isLoading && (
          <div className="w-full py-6 flex items-center justify-center">
            <Spinner className="w-6 h-6" />
          </div>
        )}

        {!isLoading && tenants.length === 0 && (
          <p className="text-center text-gray-500 py-6">
            Nenhuma prefeitura cadastrada.
          </p>
        )}
      </div>

      {isFormModalOpen && (
        <TenantFormModal
          key={tenantBeingEdited?.id ?? "new"}
          onClose={handleCloseFormModal}
          tenant={tenantBeingEdited}
        />
      )}

      {tenantBeingDeactivated && (
        <DeactivateTenantModal
          tenant={tenantBeingDeactivated}
          onClose={handleCloseDeactivateModal}
        />
      )}
    </div>
  );
}
