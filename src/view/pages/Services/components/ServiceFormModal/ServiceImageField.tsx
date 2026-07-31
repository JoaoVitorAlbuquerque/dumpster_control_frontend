import { useEffect, useMemo, useRef } from "react";
import { ImagePlus, Trash2 } from "lucide-react";

interface ServiceImageFieldProps {
  /** Capa já salva no serviço (modo edição). */
  currentImageUrl?: string;
  file: File | null;
  onSelectFile(file: File | null): void;
  /** Marcada para remoção ao salvar. */
  isMarkedForRemoval: boolean;
  onToggleRemoval(remove: boolean): void;
  disabled?: boolean;
}

export function ServiceImageField({
  currentImageUrl,
  file,
  onSelectFile,
  isMarkedForRemoval,
  onToggleRemoval,
  disabled,
}: ServiceImageFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  // Preview local do arquivo escolhido. Derivado no render (em vez de state +
  // effect, que dispara renders em cascata) e revogado na limpeza pra não vazar.
  const previewUrl = useMemo(
    () => (file ? URL.createObjectURL(file) : null),
    [file],
  );

  useEffect(() => {
    if (!previewUrl) return;

    return () => URL.revokeObjectURL(previewUrl);
  }, [previewUrl]);

  const shownUrl = previewUrl ?? (isMarkedForRemoval ? null : currentImageUrl);

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const selected = event.target.files?.[0] ?? null;

    if (selected) onToggleRemoval(false);
    onSelectFile(selected);
  }

  function handleRemove() {
    onSelectFile(null);
    if (inputRef.current) inputRef.current.value = "";
    // Só precisa chamar a API se já havia capa salva.
    onToggleRemoval(!!currentImageUrl);
  }

  return (
    <div className="space-y-2">
      <span className="text-sm text-gray-700">Imagem de capa (opcional)</span>

      <div className="flex items-center gap-3">
        {shownUrl ? (
          <img
            src={shownUrl}
            alt="Capa do serviço"
            className="w-20 h-20 rounded-lg object-cover border border-gray-200"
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
            disabled={disabled}
            className="text-sm text-[#00786f] font-semibold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed text-left"
          >
            {shownUrl ? "Trocar imagem" : "Escolher imagem"}
          </button>

          {shownUrl && (
            <button
              type="button"
              onClick={handleRemove}
              disabled={disabled}
              className="text-sm text-[#c92a2a] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1"
            >
              <Trash2 className="w-3 h-3" />
              Remover
            </button>
          )}
        </div>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleChange}
      />
    </div>
  );
}
