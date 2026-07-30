import { Input } from "../../../components/Input";
import { Button } from "../../../components/Button";
import type { Workflow } from "../../../../app/entities/Workflow";
import { WorkflowStatesEditor } from "./WorkflowStatesEditor";
import { WorkflowTransitionsEditor } from "./WorkflowTransitionsEditor";
import { useWorkflowFormController } from "../useWorkflowFormController";

interface WorkflowFormBodyProps {
  workflow: Workflow | null;
}

export function WorkflowFormBody({ workflow }: WorkflowFormBodyProps) {
  const {
    register,
    control,
    errors,
    handleSubmit,
    isLoading,
    isEditing,
    statesFieldArray,
    transitionsFieldArray,
    stateKeyOptions,
  } = useWorkflowFormController(workflow);

  return (
    <div className="flex justify-center">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-3xl border border-gray-300 rounded-sm"
      >
        <div className="flex flex-col items-center gap-2 bg-[#00000008] border-b border-b-gray-300 p-4 rounded-md">
          <span className="text-xl sm:text-2xl font-semibold text-center">
            {isEditing ? "Editar Workflow" : "Novo Workflow"}
          </span>
        </div>

        <div className="px-4 sm:px-6 mt-4 space-y-6 pb-2">
          <div className="space-y-2">
            <Input
              placeholder="Nome *"
              error={errors.name?.message}
              {...register("name")}
            />

            {!isEditing && (
              <label className="flex items-center gap-2 text-sm text-gray-700">
                <input
                  type="checkbox"
                  className="w-4 h-4 accent-teal-600"
                  {...register("isDefault")}
                />
                Definir como workflow padrão do tenant
              </label>
            )}
          </div>

          {isEditing && (
            <p className="text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
              Estados removidos daqui deixam de existir. Renomear e reordenar é
              seguro — as OS em andamento continuam válidas. Não é possível
              remover um estado que ainda tenha OS aberta.
            </p>
          )}

          <WorkflowStatesEditor
            register={register}
            control={control}
            statesFieldArray={statesFieldArray}
            statesError={errors.states?.message}
            isEditing={isEditing}
          />

          <WorkflowTransitionsEditor
            control={control}
            transitionsFieldArray={transitionsFieldArray}
            stateKeyOptions={stateKeyOptions}
            transitionErrors={errors.transitions}
          />
        </div>

        <div className="mt-8 px-4 sm:px-6 pb-4">
          <Button
            className="w-full"
            isLoading={isLoading}
            disabled={isLoading}
            type="submit"
          >
            {isEditing ? "Salvar alterações" : "Criar workflow"}
          </Button>
        </div>
      </form>
    </div>
  );
}
