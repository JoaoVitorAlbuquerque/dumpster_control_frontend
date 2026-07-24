import { useNavigate } from "react-router-dom";
import { useWorkflows } from "../../../app/hooks/useWorkflows";

export function useWorkflowsPageController() {
  const navigate = useNavigate();
  const { workflows, isLoading } = useWorkflows();

  function handleCreate() {
    navigate("/workflows/new");
  }

  function handleView(id: string) {
    navigate(`/workflows/${id}`);
  }

  return {
    workflows,
    isLoading,
    handleCreate,
    handleView,
  };
}
