import { useNavigate, useParams } from "react-router-dom";
import { useWorkflow } from "../../../app/hooks/useWorkflow";

export function useWorkflowDetailController() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { workflow, isLoading } = useWorkflow(id);

  const orderedStates = [...(workflow?.states ?? [])].sort(
    (a, b) => a.order - b.order,
  );

  const stateNameByKey = new Map(
    orderedStates.map((state) => [state.key, state.name]),
  );

  function handleBack() {
    navigate("/workflows");
  }

  return {
    workflow,
    isLoading,
    orderedStates,
    stateNameByKey,
    handleBack,
  };
}
