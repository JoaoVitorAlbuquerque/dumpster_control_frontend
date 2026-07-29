import { PlusIcon } from "lucide-react";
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
import { ServiceFormModal } from "./components/ServiceFormModal";
import { DeactivateServiceModal } from "./modals/DeactivateServiceModal";
import { useServicesPageController } from "./useServicesPageController";

export function ServicesPage() {
  const {
    services,
    isLoading,
    isFormModalOpen,
    serviceBeingEdited,
    serviceBeingDeactivated,
    handleOpenCreateModal,
    handleOpenEditModal,
    handleCloseFormModal,
    handleOpenDeactivateModal,
    handleCloseDeactivateModal,
  } = useServicesPageController();

  return (
    <div>
      <div className="mb-4 bg-white flex flex-col sm:flex-row sm:items-center justify-between rounded-md px-4 py-3 gap-3">
        <h1 className="text-lg font-semibold text-gray-800">Serviços</h1>

        <Button
          type="button"
          onClick={handleOpenCreateModal}
          className="w-full sm:w-auto"
        >
          <div className="flex items-center justify-center gap-1">
            <PlusIcon className="w-4 h-4" />
            <span>Novo serviço</span>
          </div>
        </Button>
      </div>

      <div className="bg-[#f1f3f5] rounded-2xl w-full px-4 pb-4">
        <div className="hidden md:block">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Código</TableHead>
                <TableHead>Nome</TableHead>
                <TableHead>Agrupamento</TableHead>
                <TableHead>Exige ativo</TableHead>
                <TableHead>Portal do cidadão</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Ações</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {services.map((service) => (
                <TableRow key={service.id}>
                  <TableCell className="font-medium">
                    {service.code}
                  </TableCell>
                  <TableCell>{service.name}</TableCell>
                  <TableCell>{service.group || "-"}</TableCell>
                  <TableCell>{service.requiresAsset ? "Sim" : "Não"}</TableCell>
                  <TableCell>
                    {service.allowsCitizenRequest ? "Sim" : "Não"}
                  </TableCell>
                  <TableCell>
                    <span
                      className={cn(
                        "text-xs font-semibold",
                        service.isActive === false
                          ? "text-red-600"
                          : "text-green-600",
                      )}
                    >
                      {service.isActive === false ? "Inativo" : "Ativo"}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleOpenEditModal(service)}
                        className="cursor-pointer"
                      >
                        <SquarePenIcon className="text-[#00786f]" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleOpenDeactivateModal(service)}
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
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-xl p-4 shadow-sm space-y-2"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-semibold text-gray-800">
                    {service.name}
                  </p>
                  <p className="text-sm text-gray-500">{service.code}</p>
                </div>

                <span
                  className={cn(
                    "text-xs font-semibold",
                    service.isActive === false
                      ? "text-red-600"
                      : "text-green-600",
                  )}
                >
                  {service.isActive === false ? "Inativo" : "Ativo"}
                </span>
              </div>

              <p className="text-sm text-gray-600">
                {service.group || "Sem agrupamento"} · Exige ativo:{" "}
                {service.requiresAsset ? "Sim" : "Não"} · Portal do cidadão:{" "}
                {service.allowsCitizenRequest ? "Sim" : "Não"}
              </p>

              <div className="flex items-center gap-4 pt-2 border-t border-gray-100 mt-2">
                <button
                  type="button"
                  onClick={() => handleOpenEditModal(service)}
                  className="cursor-pointer flex items-center gap-1 text-[#00786f] text-sm"
                >
                  <SquarePenIcon className="w-4 h-4" /> Editar
                </button>

                <button
                  type="button"
                  onClick={() => handleOpenDeactivateModal(service)}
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

        {!isLoading && services.length === 0 && (
          <p className="text-center text-gray-500 py-6">
            Nenhum serviço cadastrado.
          </p>
        )}
      </div>

      {isFormModalOpen && (
        <ServiceFormModal
          key={serviceBeingEdited?.id ?? "new"}
          onClose={handleCloseFormModal}
          service={serviceBeingEdited}
        />
      )}

      {serviceBeingDeactivated && (
        <DeactivateServiceModal
          service={serviceBeingDeactivated}
          onClose={handleCloseDeactivateModal}
        />
      )}
    </div>
  );
}
