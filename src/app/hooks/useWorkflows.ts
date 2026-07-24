import { useQuery } from "@tanstack/react-query";
import { workflowsService } from "../services/workflowsService";

export function useWorkflows() {
  const { data, isFetching } = useQuery({
    queryKey: ["workflows"],
    queryFn: () => workflowsService.getAll(),
    staleTime: Infinity,
  });

  return {
    workflows: data ?? [],
    isLoading: isFetching,
  };
}
