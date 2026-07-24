import { useQuery } from "@tanstack/react-query";
import { workflowsService } from "../services/workflowsService";

export function useWorkflow(id: string | undefined) {
  const { data, isFetching } = useQuery({
    queryKey: ["workflows", id],
    queryFn: () => workflowsService.getById(id!),
    enabled: !!id,
    staleTime: Infinity,
  });

  return {
    workflow: data,
    isLoading: isFetching,
  };
}
