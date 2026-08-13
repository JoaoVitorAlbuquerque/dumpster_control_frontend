import { useQuery } from "@tanstack/react-query";
import { reportsService } from "../services/reportsService";
import type { ReportFilters } from "../services/reportsService";

const POLL_INTERVAL = 2500;

const ACTIVE_STATUSES = ["PENDING", "PROCESSING"];

export function useReports(filters: ReportFilters = {}) {
  const { data, isFetching } = useQuery({
    queryKey: ["reports", filters],
    queryFn: () => reportsService.list(filters),
    // Uma consulta para a lista inteira substitui o polling item a item: enquanto
    // houver qualquer relatório na fila, a página inteira se atualiza.
    refetchInterval: (query) =>
      query.state.data?.data.some((report) =>
        ACTIVE_STATUSES.includes(report.status),
      )
        ? POLL_INTERVAL
        : false,
  });

  return {
    reports: data?.data ?? [],
    totalCount: data?.totalCount ?? 0,
    // Sem o `!data` o polling piscaria a tela em spinner a cada 2,5s.
    isLoading: isFetching && !data,
  };
}
