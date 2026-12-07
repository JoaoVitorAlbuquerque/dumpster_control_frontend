import { ArrowLeftIcon, PlusIcon } from "lucide-react";
import { Outlet } from "react-router-dom";
import { cn } from "../../../app/utils/cn";
import { Button } from "../../components/Button";
import { Select } from "../../components/Select";
import { Spinner } from "../../components/Spinner";
import {
  useServiceOrdersWorkspaceController,
  type ServiceOrdersView,
  type ServiceOrdersWorkspaceContext,
} from "./useServiceOrdersWorkspaceController";

const VIEWS: { value: ServiceOrdersView; label: string }[] = [
  { value: "board", label: "Board" },
  { value: "list", label: "Lista" },
];

export function ServiceOrdersWorkspacePage() {
  const {
    serviceId,
    service,
    isLoadingService,
    operatorOptions,
    assignedToId,
    view,
    handleChangeOperator,
    handleChangeView,
    handleBack,
    handleCreate,
  } = useServiceOrdersWorkspaceController();

  if (isLoadingService) {
    return (
      <div className="w-full py-10 flex items-center justify-center">
        <Spinner className="w-6 h-6" />
      </div>
    );
  }

  if (!service) {
    return (
      <div className="space-y-4">
        <Button type="button" variant="ghost" onClick={handleBack}>
          Voltar aos serviços
        </Button>

        <p className="text-center text-gray-500 py-10 bg-[#f1f3f5] rounded-2xl">
          Serviço não encontrado.
        </p>
      </div>
    );
  }

  const context: ServiceOrdersWorkspaceContext = { serviceId, assignedToId };

  return (
    <div>
      <div className="mb-4 bg-white flex flex-col lg:flex-row lg:items-center justify-between rounded-md px-4 py-3 gap-3">
        <div className="flex items-center gap-2 flex-wrap flex-1">
          <button
            type="button"
            onClick={handleBack}
            title="Voltar aos serviços"
            className="p-2 rounded-md bg-gray-200 hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <ArrowLeftIcon className="w-4 h-4" />
          </button>

          <h1 className="text-lg font-semibold text-gray-800 mr-2">
            {service.name}
          </h1>

          <div className="w-full sm:w-56">
            <Select
              value={assignedToId || "ALL"}
              onChange={handleChangeOperator}
              placeholder="Filtrar por operador"
              options={[
                { value: "ALL", label: "Todos os operadores" },
                ...operatorOptions,
              ]}
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="flex items-center gap-1 bg-gray-100 rounded-full p-1 w-full sm:w-auto">
            {VIEWS.map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() => handleChangeView(item.value)}
                className={cn(
                  "flex-1 sm:flex-none text-xs font-semibold px-4 py-1.5 rounded-full transition-colors cursor-pointer whitespace-nowrap",
                  view === item.value
                    ? "bg-white text-[#00786f] shadow-sm"
                    : "text-gray-600 hover:text-gray-800",
                )}
              >
                {item.label}
              </button>
            ))}
          </div>

          <Button
            type="button"
            onClick={handleCreate}
            className="w-full sm:w-auto"
          >
            <div className="flex items-center justify-center gap-1">
              <PlusIcon className="w-4 h-4" />
              <span>Nova OS</span>
            </div>
          </Button>
        </div>
      </div>

      <Outlet context={context} />
    </div>
  );
}
