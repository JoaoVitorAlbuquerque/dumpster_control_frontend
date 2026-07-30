import { PlusIcon } from "lucide-react";
import { Button } from "../../components/Button";
import { Select } from "../../components/Select";
import { Spinner } from "../../components/Spinner";
import { ServiceOrderBoardColumn } from "./components/ServiceOrderBoardColumn";
import { useServiceOrdersPageController } from "./useServiceOrdersPageController";

export function ServiceOrdersPage() {
  const {
    serviceOptions,
    operatorOptions,
    serviceId,
    setServiceId,
    assignedToId,
    setAssignedToId,
    orderedStates,
    ordersByStateId,
    isLoading,
    handleView,
    handleCreate,
  } = useServiceOrdersPageController();

  return (
    <div>
      <div className="mb-4 bg-white flex flex-col sm:flex-row sm:items-center justify-between rounded-md px-4 py-3 gap-3">
        <div className="flex items-center gap-2 flex-wrap flex-1">
          <div className="w-full sm:w-64">
            <Select
              placeholder="Serviço *"
              value={serviceId}
              onChange={setServiceId}
              options={serviceOptions}
            />
          </div>

          <div className="w-full sm:w-56">
          <Select
            value={assignedToId}
            onChange={(value) =>
              setAssignedToId(value === "ALL" ? "" : value)
            }
            placeholder="Filtrar por operador"
            options={[
              { value: "ALL", label: "Todos os operadores" },
              ...operatorOptions,
            ]}
          />
          </div>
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

      {!serviceId && (
        <p className="text-center text-gray-500 py-10 bg-[#f1f3f5] rounded-2xl">
          Selecione um serviço para ver o board.
        </p>
      )}

      {serviceId && isLoading && (
        <div className="w-full py-10 flex items-center justify-center">
          <Spinner className="w-6 h-6" />
        </div>
      )}

      {serviceId && !isLoading && orderedStates.length === 0 && (
        <p className="text-center text-gray-500 py-10 bg-[#f1f3f5] rounded-2xl">
          Esse serviço não tem um workflow com estados configurados.
        </p>
      )}

      {serviceId && !isLoading && orderedStates.length > 0 && (
        <div className="flex gap-3 overflow-x-auto pb-2">
          {orderedStates.map((state) => (
            <ServiceOrderBoardColumn
              key={state.id}
              state={state}
              orders={ordersByStateId.get(state.id) ?? []}
              onSelectOrder={handleView}
            />
          ))}
        </div>
      )}
    </div>
  );
}
