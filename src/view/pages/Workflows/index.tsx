import { PlusIcon, Workflow as WorkflowIcon } from "lucide-react";
import { Button } from "../../components/Button";
import { Spinner } from "../../components/Spinner";
import { useWorkflowsPageController } from "./useWorkflowsPageController";

export function WorkflowsPage() {
  const { workflows, isLoading, handleCreate, handleView } =
    useWorkflowsPageController();

  return (
    <div>
      <div className="mb-4 bg-white flex flex-col sm:flex-row sm:items-center justify-between rounded-md px-4 py-3 gap-3">
        <h1 className="text-lg font-semibold text-gray-800">Workflows</h1>

        <Button
          type="button"
          onClick={handleCreate}
          className="w-full sm:w-auto"
        >
          <div className="flex items-center justify-center gap-1">
            <PlusIcon className="w-4 h-4" />
            <span>Novo workflow</span>
          </div>
        </Button>
      </div>

      <div className="bg-[#f1f3f5] rounded-2xl w-full px-4 pb-4 pt-3 space-y-3">
        {workflows.map((workflow) => (
          <button
            key={workflow.id}
            type="button"
            onClick={() => handleView(workflow.id)}
            className="w-full text-left bg-white rounded-xl p-4 shadow-sm flex items-center justify-between gap-3 cursor-pointer hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <WorkflowIcon className="w-5 h-5 text-teal-700 shrink-0" />
              <span className="font-medium text-gray-800">
                {workflow.name}
              </span>
            </div>

            {workflow.isDefault && (
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-teal-100 text-teal-700 whitespace-nowrap">
                Padrão
              </span>
            )}
          </button>
        ))}

        {isLoading && (
          <div className="w-full py-6 flex items-center justify-center">
            <Spinner className="w-6 h-6" />
          </div>
        )}

        {!isLoading && workflows.length === 0 && (
          <p className="text-center text-gray-500 py-6">
            Nenhum workflow cadastrado.
          </p>
        )}
      </div>
    </div>
  );
}
