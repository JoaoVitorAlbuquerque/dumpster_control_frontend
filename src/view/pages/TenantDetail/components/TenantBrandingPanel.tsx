import { useRef } from "react";
import { ImagePlus, Trash2 } from "lucide-react";
import type { Tenant } from "../../../../app/entities/Tenant";
import { Button } from "../../../components/Button";

interface TenantBrandingPanelProps {
  tenant: Tenant;
  onUpload(file: File): void;
  isUploading: boolean;
  onRemove(): void;
  isRemoving: boolean;
}

export function TenantBrandingPanel({
  tenant,
  onUpload,
  isUploading,
  onRemove,
  isRemoving,
}: TenantBrandingPanelProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const isBusy = isUploading || isRemoving;

  return (
    <div className="bg-white rounded-xl p-4 space-y-3">
      <div>
        <h2 className="font-bold text-gray-800">Identidade visual</h2>
        <p className="text-sm text-gray-500">
          Aparece no portal do cidadão desta prefeitura.
        </p>
      </div>

      <div className="flex items-center gap-4">
        {tenant.logoUrl ? (
          <img
            src={tenant.logoUrl}
            alt={`Logo de ${tenant.name}`}
            className="w-20 h-20 rounded-lg object-contain border border-gray-200 bg-white p-1"
          />
        ) : (
          <div className="w-20 h-20 rounded-lg border border-dashed border-gray-300 flex items-center justify-center text-gray-400">
            <ImagePlus className="w-6 h-6" />
          </div>
        )}

        <div className="flex flex-col gap-1">
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={isBusy}
            className="text-sm text-[#00786f] font-semibold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed text-left"
          >
            {tenant.logoUrl ? "Trocar logo" : "Enviar logo"}
          </button>

          {tenant.logoUrl && (
            <button
              type="button"
              onClick={onRemove}
              disabled={isBusy}
              className="text-sm text-[#c92a2a] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1"
            >
              <Trash2 className="w-3 h-3" />
              Remover
            </button>
          )}
        </div>

        {isUploading && (
          <Button type="button" isLoading disabled className="ml-auto">
            Enviando
          </Button>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) onUpload(file);
          event.target.value = "";
        }}
      />
    </div>
  );
}
