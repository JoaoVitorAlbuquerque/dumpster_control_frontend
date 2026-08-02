import { useQuery } from "@tanstack/react-query";
import { maintenancePlansService } from "../services/maintenancePlansService";
import type { MaintenanceDueFilters } from "../services/maintenancePlansService";

export function useMaintenancePlans(
  filters: { assetId?: string; categoryId?: string } = {},
) {
  const { data, isFetching } = useQuery({
    queryKey: ["maintenance-plans", filters],
    queryFn: () => maintenancePlansService.getAll(filters),
    staleTime: Infinity,
  });

  return { plans: data ?? [], isLoading: isFetching && !data };
}

export function useMaintenanceDue(filters: MaintenanceDueFilters = {}) {
  const { data, isFetching } = useQuery({
    queryKey: ["maintenance-plans", "due", filters],
    // Depende de odômetro e manutenções concluídas: não vale cachear.
    queryFn: () => maintenancePlansService.getDue(filters),
    staleTime: 0,
  });

  return { due: data ?? [], isLoading: isFetching && !data };
}
