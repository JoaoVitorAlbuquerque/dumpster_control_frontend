import { ArrowRightIcon, ImageOffIcon } from "lucide-react";
import type { Service } from "../../../../app/entities/Service";

interface ServiceCardProps {
  service: Service;
  onSelect(serviceId: string): void;
}

export function ServiceCard({ service, onSelect }: ServiceCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(service.id)}
      className="group relative text-left bg-white rounded-3xl shadow-sm p-3 flex flex-col gap-3 cursor-pointer hover:shadow-md transition-shadow"
    >
      <div className="relative h-48 rounded-2xl overflow-hidden bg-gray-200">
        {service.imageUrl ? (
          <img
            src={service.imageUrl}
            alt={service.name}
            loading="lazy"
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            <ImageOffIcon className="w-8 h-8" />
          </div>
        )}

        {service.group && (
          <span className="absolute top-0 left-0 bg-white text-gray-700 text-sm px-5 py-2 rounded-br-2xl">
            {service.group}
          </span>
        )}
      </div>

      <div className="px-1 space-y-1 flex-1">
        <h2 className="text-lg font-bold text-gray-800">{service.name}</h2>

        {service.description && (
          <p className="text-sm text-gray-600 line-clamp-3">
            {service.description}
          </p>
        )}
      </div>

      {!service.isActive && (
        <div className="px-1">
          <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-gray-200 text-gray-600">
            Inativo
          </span>
        </div>
      )}

      <span className="flex items-center justify-center gap-2 h-12 rounded-full bg-teal-600 group-hover:bg-teal-800 text-white font-semibold transition-colors">
        Ver board
        <ArrowRightIcon className="w-4 h-4" />
      </span>
    </button>
  );
}
