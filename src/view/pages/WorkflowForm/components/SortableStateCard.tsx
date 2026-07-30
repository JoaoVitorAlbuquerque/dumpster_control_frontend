import { Controller, type UseFormReturn } from "react-hook-form";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Trash2 } from "lucide-react";
import { Input } from "../../../components/Input";
import { Select } from "../../../components/Select";
import { workflowStateCategoryOptions } from "../../../../app/config/workflowOptions";
import { cn } from "../../../../app/utils/cn";
import type { WorkflowFormData } from "../useWorkflowFormController";

interface SortableStateCardProps {
  /** `field.id` do useFieldArray — estável entre renders. */
  id: string;
  index: number;
  position: number;
  register: UseFormReturn<WorkflowFormData>["register"];
  control: UseFormReturn<WorkflowFormData>["control"];
  isEditing: boolean;
  canRemove: boolean;
  onRemove(): void;
}

export function SortableStateCard({
  id,
  index,
  position,
  register,
  control,
  isEditing,
  canRemove,
  onRemove,
}: SortableStateCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  return (
    <div
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
      }}
      className={cn(
        "bg-white rounded-xl p-4 shadow-sm space-y-2",
        isDragging && "opacity-60 z-10 relative shadow-lg",
      )}
    >
      <div className="flex items-center gap-2">
        <button
          type="button"
          // `touch-none` impede o navegador de rolar a página durante o arraste.
          className="cursor-grab active:cursor-grabbing text-gray-400 hover:text-gray-600 touch-none shrink-0"
          aria-label={`Reordenar estado ${position}`}
          {...attributes}
          {...listeners}
        >
          <GripVertical className="w-5 h-5" />
        </button>

        <span className="text-xs font-semibold text-gray-500 shrink-0">
          {position}º
        </span>

        <div
          className={cn(
            "grid grid-cols-1 gap-2 flex-1",
            isEditing ? "sm:grid-cols-1" : "sm:grid-cols-2",
          )}
        >
          {!isEditing && (
            <Input placeholder="Chave *" {...register(`states.${index}.key`)} />
          )}

          <Input placeholder="Nome *" {...register(`states.${index}.name`)} />
        </div>
      </div>

      <Controller
        control={control}
        name={`states.${index}.category`}
        render={({ field: { onChange, value } }) => (
          <Select
            placeholder="Categoria"
            onChange={onChange}
            value={value}
            options={workflowStateCategoryOptions}
          />
        )}
      />

      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 text-sm text-gray-700">
            <input
              type="checkbox"
              className="w-4 h-4 accent-teal-600"
              {...register(`states.${index}.isInitial`)}
            />
            Inicial
          </label>

          <label className="flex items-center gap-2 text-sm text-gray-700">
            <input
              type="checkbox"
              className="w-4 h-4 accent-teal-600"
              {...register(`states.${index}.isFinal`)}
            />
            Final
          </label>
        </div>

        <button
          type="button"
          onClick={onRemove}
          disabled={!canRemove}
          className="cursor-pointer text-[#c92a2a] disabled:opacity-30 disabled:cursor-not-allowed"
          title="Remover estado"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
