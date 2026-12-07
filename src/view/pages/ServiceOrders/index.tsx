import { Spinner } from "../../components/Spinner";
import { ServiceCard } from "./components/ServiceCard";
import { useServiceOrdersPageController } from "./useServiceOrdersPageController";

export function ServiceOrdersPage() {
  const { services, isLoading, handleSelectService } =
    useServiceOrdersPageController();

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-md px-4 py-3">
        <h1 className="text-lg font-semibold text-gray-800">
          Ordens de Serviço
        </h1>
        <p className="text-sm text-gray-500">
          Selecione um serviço para ver as ordens de serviço.
        </p>
      </div>

      {isLoading && (
        <div className="w-full py-10 flex items-center justify-center">
          <Spinner className="w-6 h-6" />
        </div>
      )}

      {!isLoading && services.length === 0 && (
        <p className="text-center text-gray-500 py-10 bg-[#f1f3f5] rounded-2xl">
          Nenhum serviço cadastrado.
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {services.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            onSelect={handleSelectService}
          />
        ))}
      </div>
    </div>
  );
}
