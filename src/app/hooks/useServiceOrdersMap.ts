import { useQuery } from "@tanstack/react-query";
import type { WorkflowStateCategory } from "../entities/Workflow";
import { serviceOrdersService } from "../services/serviceOrdersService";

export function useServiceOrdersMap(categories: WorkflowStateCategory[]) {
  const { data, isFetching } = useQuery({
    queryKey: ["service-orders", "map", categories],
    queryFn: () => serviceOrdersService.getForMap(categories),
    staleTime: Infinity,
  });

  return {
    points: data ?? [],
    isLoading: isFetching,
  };
}
