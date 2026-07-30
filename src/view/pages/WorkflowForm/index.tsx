import { useParams } from "react-router-dom";
import { useWorkflow } from "../../../app/hooks/useWorkflow";
import { Spinner } from "../../components/Spinner";
import { WorkflowFormBody } from "./components/WorkflowFormBody";

/**
 * Porta de entrada: na edição, espera o workflow carregar antes de montar o
 * formulário, senão o `useForm` nasce com `defaultValues` vazios.
 */
export function WorkflowFormPage() {
  const { id } = useParams<{ id: string }>();
  const { workflow, isLoading } = useWorkflow(id);

  if (id && (isLoading || !workflow)) {
    return (
      <div className="flex items-center justify-center py-20">
        <Spinner className="w-6 h-6" />
      </div>
    );
  }

  return <WorkflowFormBody workflow={workflow ?? null} />;
}
