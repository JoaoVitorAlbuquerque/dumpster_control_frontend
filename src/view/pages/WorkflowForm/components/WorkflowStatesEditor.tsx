import { Controller, type UseFormReturn, type UseFieldArrayReturn } from "react-hook-form";
import { Plus, Trash2 } from "lucide-react";
import { Input } from "../../../components/Input";
import { Select } from "../../../components/Select";
import { Button } from "../../../components/Button";
import { workflowStateCategoryOptions } from "../../../../app/config/workflowOptions";
import type { WorkflowFormData } from "../useWorkflowFormController";

interface WorkflowStatesEditorProps {
  register: UseFormReturn<WorkflowFormData>["register"];
  control: UseFormReturn<WorkflowFormData>["control"];
  statesFieldArray: UseFieldArrayReturn<WorkflowFormData, "states">;
  statesError?: string;
}

export function WorkflowStatesEditor({
  register,
  control,
  statesFieldArray,
  statesError,
}: WorkflowStatesEditorProps) {
  const { fields, append, remove } = statesFieldArray;

  return (
    <div>
      <div className="flex items-center justify-between">
        <span className="text-lg font-bold text-gray-800">Estados</span>

        <Button
          type="button"
          variant="ghost"
          onClick={() =>
            append({
              key: "",
              name: "",
              order: String(fields.length),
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

      {statesError && (
        <p className="text-red-500 text-sm mt-2">{statesError}</p>
      )}

      <div className="space-y-3 mt-3">
        {fields.map((field, index) => (
          <div
            key={field.id}
            className="bg-white rounded-xl p-4 shadow-sm space-y-2"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <Input
                placeholder="Chave *"
                {...register(`states.${index}.key`)}
              />
              <Input
                placeholder="Nome *"
                {...register(`states.${index}.name`)}
              />
              <Input
                type="number"
                placeholder="Ordem *"
                {...register(`states.${index}.order`)}
              />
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
                onClick={() => remove(index)}
                disabled={fields.length === 1}
                className="cursor-pointer text-[#c92a2a] disabled:opacity-30 disabled:cursor-not-allowed"
                title="Remover estado"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
