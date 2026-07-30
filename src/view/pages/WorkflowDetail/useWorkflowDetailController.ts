import { useNavigate, useParams } from "react-router-dom";
import { useWorkflow } from "../../../app/hooks/useWorkflow";

export function useWorkflowDetailController() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { workflow, isLoading } = useWorkflow(id);

  const orderedStates = [...(workflow?.states ?? [])].sort(
    (a, b) => a.order - b.order,
  );

  const stateNameById = new Map(
    orderedStates.map((state) => [state.id, state.name]),
  );

  function handleBack() {
    navigate("/workflows");
  }

  function handleEdit() {
    navigate(`/workflows/${id}/edit`);
  }

  return {
    workflow,
    isLoading,
    orderedStates,
    stateNameById,
    handleBack,
    handleEdit,
  };
}
