import {
  Controller,
  type UseFormReturn,
  type UseFieldArrayReturn,
  type FieldErrors,
} from "react-hook-form";
import { Plus, Trash2 } from "lucide-react";
import { Select } from "../../../components/Select";
import { Button } from "../../../components/Button";
import { roleOptions, type Role } from "../../../../app/config/roles";
import type { WorkflowFormData } from "../useWorkflowFormController";

interface WorkflowTransitionsEditorProps {
  control: UseFormReturn<WorkflowFormData>["control"];
  transitionsFieldArray: UseFieldArrayReturn<WorkflowFormData, "transitions">;
  stateKeyOptions: { value: string; label: string }[];
  transitionErrors?: FieldErrors<WorkflowFormData>["transitions"];
}

export function WorkflowTransitionsEditor({
  control,
  transitionsFieldArray,
  stateKeyOptions,
  transitionErrors,
}: WorkflowTransitionsEditorProps) {
  const { fields, append, remove } = transitionsFieldArray;

  return (
    <div>
      <div className="flex items-center justify-between">
        <span className="text-lg font-bold text-gray-800">Transições</span>

        <Button
          type="button"
          variant="ghost"
          onClick={() =>
            append({ fromKey: "", toKey: "", allowedRoles: [] })
          }
        >
          <div className="flex items-center gap-1">
            <Plus className="w-4 h-4" />
            <span>Adicionar transição</span>
          </div>
        </Button>
      </div>

      <div className="space-y-3 mt-3">
        {fields.map((field, index) => (
          <div
            key={field.id}
            className="bg-white rounded-xl p-4 shadow-sm space-y-2"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <Controller
                control={control}
                name={`transitions.${index}.fromKey`}
                render={({ field: { onChange, value } }) => (
                  <Select
                    placeholder="De *"
                    onChange={onChange}
                    value={value}
                    options={stateKeyOptions}
                  />
                )}
              />

              <Controller
                control={control}
                name={`transitions.${index}.toKey`}
                render={({ field: { onChange, value } }) => (
                  <Select
                    placeholder="Para *"
                    onChange={onChange}
                    value={value}
                    error={transitionErrors?.[index]?.toKey?.message}
                    options={stateKeyOptions}
                  />
                )}
              />
            </div>

            <div>
              <span className="text-sm font-semibold text-gray-700">
                Papéis permitidos
              </span>

              <Controller
                control={control}
                name={`transitions.${index}.allowedRoles`}
                render={({ field: { onChange, value } }) => (
                  <div className="flex items-center gap-4 flex-wrap mt-1">
                    {roleOptions.map((role) => (
                      <label
                        key={role.value}
                        className="flex items-center gap-2 text-sm text-gray-700"
                      >
                        <input
                          type="checkbox"
                          className="w-4 h-4 accent-teal-600"
                          checked={(value ?? []).includes(role.value)}
                          onChange={(event) => {
                            const current = value ?? [];
                            onChange(
                              event.target.checked
                                ? [...current, role.value]
                                : current.filter(
                                    (r: Role) => r !== role.value,
                                  ),
                            );
                          }}
                        />
                        {role.label}
                      </label>
                    ))}
                  </div>
                )}
              />
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => remove(index)}
                className="cursor-pointer text-[#c92a2a]"
                title="Remover transição"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}

        {fields.length === 0 && (
          <p className="text-sm text-gray-500">Nenhuma transição adicionada.</p>
        )}
      </div>
    </div>
  );
}
