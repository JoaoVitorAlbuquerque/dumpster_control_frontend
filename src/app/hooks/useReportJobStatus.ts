import { useQuery } from "@tanstack/react-query";
import { reportsService } from "../services/reportsService";

const ACTIVE_STATUSES = ["PENDING", "PROCESSING"];

export function useReportJobStatus(jobId: string) {
  const { data, isFetching } = useQuery({
    queryKey: ["report-jobs", jobId],
    queryFn: () => reportsService.getById(jobId),
    refetchInterval: (query) => {
      const status = query.state.data?.status;
      return status && ACTIVE_STATUSES.includes(status) ? 2500 : false;
    },
  });

  return {
    job: data,
    isLoading: isFetching,
  };
}
