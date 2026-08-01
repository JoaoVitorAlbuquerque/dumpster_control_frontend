import { SearchIcon } from "lucide-react";
import { Button } from "../../components/Button";
import { PortalHeader } from "../../components/PortalHeader";
import { Spinner } from "../../components/Spinner";
import { usePortalCatalogController } from "./usePortalCatalogController";

export function PortalCatalog() {
  const { services, isLoading, handleRequest, handleTrack } =
    usePortalCatalogController();

  return (
    <div className="max-w-5xl mx-auto">
      <PortalHeader />

      <div className="mb-4 bg-white flex flex-col sm:flex-row sm:items-center justify-between rounded-md px-4 py-3 gap-3">
        <div>
          <h1 className="text-lg font-semibold text-gray-800">
            Portal de Serviços
          </h1>
          <p className="text-sm text-gray-500">
            Escolha um serviço para fazer sua solicitação.
          </p>
        </div>

        <Button
          type="button"
          variant="ghost"
          onClick={handleTrack}
          className="w-full sm:w-auto"
        >
          <div className="flex items-center justify-center gap-1">
            <SearchIcon className="w-4 h-4" />
            <span>Acompanhar por protocolo</span>
          </div>
        </Button>
      </div>

      {isLoading && (
        <div className="w-full py-10 flex items-center justify-center">
          <Spinner className="w-6 h-6" />
        </div>
      )}

      {!isLoading && services.length === 0 && (
        <p className="text-center text-gray-500 py-10 bg-[#f1f3f5] rounded-2xl">
          Nenhum serviço disponível para solicitação no momento.
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {services.map((service) => (
          <div
            key={service.id}
            className="bg-white rounded-xl shadow-sm flex flex-col gap-3 overflow-hidden"
          >
            {service.imageUrl && (
              <img
                src={service.imageUrl}
                alt={service.name}
                loading="lazy"
                className="w-full h-36 object-cover"
              />
            )}

            <div className="flex-1 space-y-1 px-5 pt-2">
              {service.group && (
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-teal-100 text-teal-700">
                  {service.group}
                </span>
              )}

              <h2 className="font-semibold text-gray-800">{service.name}</h2>

              {service.description && (
                <p className="text-sm text-gray-600">{service.description}</p>
              )}
            </div>

            <div className="px-5 pb-5">
              <Button
                type="button"
                className="w-full"
                onClick={() => handleRequest(service.id)}
              >
                Solicitar
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
