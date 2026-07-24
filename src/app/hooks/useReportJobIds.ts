import { useCallback, useState } from "react";
import { localStorageKeys } from "../config/localStorageKeys";

function readStoredJobIds(): string[] {
  const raw = localStorage.getItem(localStorageKeys.REPORT_JOB_IDS);

  if (!raw) return [];

  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function useReportJobIds() {
  const [jobIds, setJobIds] = useState<string[]>(readStoredJobIds);

  const persist = useCallback((ids: string[]) => {
    localStorage.setItem(localStorageKeys.REPORT_JOB_IDS, JSON.stringify(ids));
    setJobIds(ids);
  }, []);

  const addJobId = useCallback(
    (id: string) => {
      persist([id, ...jobIds.filter((jobId) => jobId !== id)]);
    },
    [jobIds, persist],
  );

  const removeJobId = useCallback(
    (id: string) => {
      persist(jobIds.filter((jobId) => jobId !== id));
    },
    [jobIds, persist],
  );

  return {
    jobIds,
    addJobId,
    removeJobId,
  };
}
