import { useState } from "react";
import type { ServiceOrdersListFilters } from "../../useServiceOrdersListController";

export function useFiltersModal(initialFilters: ServiceOrdersListFilters) {
  const [selectedStartDate, setSelectedStartDate] = useState(
    initialFilters.startDate,
  );
  const [selectedEndDate, setSelectedEndDate] = useState(
    initialFilters.endDate,
  );
  const [selectedStateId, setSelectedStateId] = useState(
    initialFilters.stateId,
  );
  const [onlyUnassigned, setOnlyUnassigned] = useState(
    !!initialFilters.onlyUnassigned,
  );

  function handleChangeStartDate(date: Date) {
    setSelectedStartDate(date);
  }

  function handleChangeEndDate(date: Date) {
    setSelectedEndDate(date);
  }

  function handleSelectedState(value: string) {
    setSelectedStateId(value === "ALL" ? undefined : value);
  }

  function toggleOnlyUnassigned() {
    setOnlyUnassigned((previous) => !previous);
  }

  return {
    selectedStartDate,
    selectedEndDate,
    selectedStateId,
    onlyUnassigned,
    handleChangeStartDate,
    handleChangeEndDate,
    handleSelectedState,
    toggleOnlyUnassigned,
  };
}
