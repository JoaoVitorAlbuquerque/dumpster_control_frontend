import { ArrowLeft } from "lucide-react";
import { Button } from "../../components/Button";
import { SquarePenIcon } from "../../components/icons/SquarePenIcon";
import { Spinner } from "../../components/Spinner";
import { cn } from "../../../app/utils/cn";
import { WORKFLOW_STATE_CATEGORY_LABELS } from "../../../app/config/workflowOptions";
import { ROLE_LABELS } from "../../../app/config/roles";
import { useWorkflowDetailController } from "./useWorkflowDetailController";

export function WorkflowDetailPage() {
  const {
    workflow,
    isLoading,
    orderedStates,
    stateNameById,
    handleBack,
    handleEdit,
  } = useWorkflowDetailController();

  if (isLoading || !workflow) {
    return (
      <div className="flex items-center justify-center py-20">
        <Spinner className="w-6 h-6" />
      </div>
    );
  }

  return (
    <div>
      <button
        type="button"
        onClick={handleBack}
        className="flex items-center gap-1 text-gray-600 hover:text-gray-800 text-sm mb-3 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        Voltar para Workflows
      </button>

      <div className="bg-white rounded-md px-4 py-3 mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3 flex-wrap">
          <h1 className="text-lg font-semibold text-gray-800">
            {workflow.name}
          </h1>

          {workflow.isDefault && (
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-teal-100 text-teal-700">
              Padrão
            </span>
          )}
        </div>

        <Button
          type="button"
          onClick={handleEdit}
          className="w-full sm:w-auto"
        >
          <div className="flex items-center justify-center gap-1">
            <SquarePenIcon className="w-4 h-4" />
            <span>Editar</span>
          </div>
        </Button>
      </div>

      <div className="bg-[#f1f3f5] rounded-2xl w-full p-4 space-y-6">
        <div>
          <h2 className="text-lg font-bold text-gray-800 mb-2">Estados</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {orderedStates.map((state) => (
              <div
                key={state.id}
                className="bg-white rounded-xl p-4 shadow-sm space-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-gray-800">
                    {state.order}. {state.name}
                  </span>
                </div>

                <div className="flex items-center gap-2 flex-wrap pt-1">
                  {state.category && (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-gray-200 text-gray-700">
                      {WORKFLOW_STATE_CATEGORY_LABELS[state.category]}
                    </span>
                  )}

                  {state.isInitial && (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">
                      Inicial
                    </span>
                  )}

                  {state.isFinal && (
                    <span
                      className={cn(
                        "text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-700",
                      )}
                    >
                      Final
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-lg font-bold text-gray-800 mb-2">Transições</h2>

          <div className="space-y-3">
            {(workflow.transitions ?? []).map((transition) => (
              <div
                key={transition.id}
                className="bg-white rounded-xl p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <span className="text-gray-800 font-medium">
                  {stateNameById.get(transition.fromStateId) ??
                    transition.fromStateId}
                  {" → "}
                  {stateNameById.get(transition.toStateId) ??
                    transition.toStateId}
                </span>

                <div className="flex items-center gap-2 flex-wrap">
                  {(transition.allowedRoles ?? []).map((role) => (
                    <span
                      key={role}
                      className="text-xs px-2 py-0.5 rounded-full bg-gray-200 text-gray-700"
                    >
                      {ROLE_LABELS[role]}
                    </span>
                  ))}
                </div>
              </div>
            ))}

            {(workflow.transitions ?? []).length === 0 && (
              <p className="text-center text-gray-500 py-4">
                Nenhuma transição cadastrada.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
