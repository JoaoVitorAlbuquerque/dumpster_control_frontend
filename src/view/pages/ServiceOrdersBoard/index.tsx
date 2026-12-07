import { Spinner } from "../../components/Spinner";
import { ServiceOrderBoardColumn } from "./components/ServiceOrderBoardColumn";
import { useServiceOrdersBoardController } from "./useServiceOrdersBoardController";

export function ServiceOrdersBoardPage() {
  const { orderedStates, ordersByStateId, isLoading, handleView } =
    useServiceOrdersBoardController();

  if (isLoading) {
    return (
      <div className="w-full py-10 flex items-center justify-center">
        <Spinner className="w-6 h-6" />
      </div>
    );
  }

  if (orderedStates.length === 0) {
    return (
      <p className="text-center text-gray-500 py-10 bg-[#f1f3f5] rounded-2xl">
        Esse serviço não tem um workflow com estados configurados.
      </p>
    );
  }

  return (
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
  );
}
