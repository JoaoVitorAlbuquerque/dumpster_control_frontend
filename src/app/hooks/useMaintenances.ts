import { useQuery } from "@tanstack/react-query";
import { maintenancesService } from "../services/maintenancesService";
import type { MaintenanceFilters } from "../services/maintenancesService";

export function useMaintenances(filters: MaintenanceFilters) {
  const { data, isFetching } = useQuery({
    queryKey: ["maintenances", filters],
    queryFn: () => maintenancesService.getAll(filters),
    staleTime: Infinity,
  });

  return {
    maintenances: data?.data ?? [],
    totalCount: data?.totalCount ?? 0,
    isLoading: isFetching && !data,
  };
}
