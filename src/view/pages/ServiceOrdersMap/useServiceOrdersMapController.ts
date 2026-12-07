import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { ServiceOrderMapPoint } from "../../../app/entities/ServiceOrderMapPoint";
import type { WorkflowStateCategory } from "../../../app/entities/Workflow";
import { useServiceOrdersMap } from "../../../app/hooks/useServiceOrdersMap";

/** Por padrão o mapa mostra só as OS em atendimento (como no doc). */
const DEFAULT_CATEGORIES: WorkflowStateCategory[] = ["IN_PROGRESS"];

export function useServiceOrdersMapController() {
  const navigate = useNavigate();

  const [categories, setCategories] =
    useState<WorkflowStateCategory[]>(DEFAULT_CATEGORIES);
  const [selected, setSelected] = useState<ServiceOrderMapPoint | null>(null);

  const { points, isLoading } = useServiceOrdersMap(categories);

  function handleToggleCategory(category: WorkflowStateCategory) {
    setSelected(null);
    setCategories((previous) =>
      previous.includes(category)
        ? previous.filter((item) => item !== category)
        : [...previous, category],
    );
  }

  function handleOpenOrder(id: string) {
    navigate(`/service-orders/detail/${id}`);
  }

  const initialViewState =
    points.length > 0
      ? { latitude: points[0].lat, longitude: points[0].lng, zoom: 12 }
      : { latitude: -24.06, longitude: -53.02, zoom: 11 };

  return {
    points,
    isLoading,
    categories,
    selected,
    setSelected,
    handleToggleCategory,
    handleOpenOrder,
    initialViewState,
  };
}
