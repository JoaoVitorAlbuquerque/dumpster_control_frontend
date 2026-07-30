import type { UseFormReturn, UseFieldArrayReturn } from "react-hook-form";
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { restrictToVerticalAxis } from "./restrictToVerticalAxis";
import { Plus } from "lucide-react";
import { Button } from "../../../components/Button";
import { SortableStateCard } from "./SortableStateCard";
import type { WorkflowFormData } from "../useWorkflowFormController";

interface WorkflowStatesEditorProps {
  register: UseFormReturn<WorkflowFormData>["register"];
  control: UseFormReturn<WorkflowFormData>["control"];
  statesFieldArray: UseFieldArrayReturn<WorkflowFormData, "states">;
  statesError?: string;
  /** Na edição a chave é interna (gerada), então não é exibida. */
  isEditing?: boolean;
}

export function WorkflowStatesEditor({
  register,
  control,
  statesFieldArray,
  statesError,
  isEditing = false,
}: WorkflowStatesEditorProps) {
  const { fields, append, remove, move } = statesFieldArray;

  const sensors = useSensors(
    // Só começa a arrastar após 8px, senão o clique nos inputs vira drag.
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;

    if (!over || active.id === over.id) return;

    const from = fields.findIndex((field) => field.id === active.id);
    const to = fields.findIndex((field) => field.id === over.id);

    if (from !== -1 && to !== -1) move(from, to);
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <span className="text-lg font-bold text-gray-800">Estados</span>

        <Button
          type="button"
          variant="ghost"
          onClick={() =>
            append({
              // Estado novo não tem `stateId`; a chave só liga as transições.
              key: isEditing ? `novo-${crypto.randomUUID().slice(0, 8)}` : "",
              name: "",
              isInitial: false,
              isFinal: false,
              category: "OPEN",
            })
          }
        >
          <div className="flex items-center gap-1">
            <Plus className="w-4 h-4" />
            <span>Adicionar estado</span>
          </div>
        </Button>
      </div>

      <p className="text-xs text-gray-500 mt-1">
        Arraste pelo punho à esquerda para definir a ordem dos estados.
      </p>

      {statesError && <p className="text-red-500 text-sm mt-2">{statesError}</p>}

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        modifiers={[restrictToVerticalAxis]}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={fields.map((field) => field.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-3 mt-3">
            {fields.map((field, index) => (
              <SortableStateCard
                key={field.id}
                id={field.id}
                index={index}
                position={index + 1}
                register={register}
                control={control}
                isEditing={isEditing}
                canRemove={fields.length > 1}
                onRemove={() => remove(index)}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
}
