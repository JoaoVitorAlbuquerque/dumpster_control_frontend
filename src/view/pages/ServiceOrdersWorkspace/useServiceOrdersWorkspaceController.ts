import { useLocation, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useService } from "../../../app/hooks/useService";
import { useAccountOptions } from "../../../app/hooks/useAccountOptions";

export type ServiceOrdersView = "board" | "list";

/** O que o layout entrega às telas filhas (board e lista) via `<Outlet context>`. */
export interface ServiceOrdersWorkspaceContext {
  serviceId: string;
  assignedToId: string;
}

export function useServiceOrdersWorkspaceController() {
  const { serviceId = "" } = useParams<{ serviceId: string }>();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();

  const { service, isLoading: isLoadingService } = useService(serviceId);
  const { accounts: operators } = useAccountOptions("SERVICE_ORDER_ASSIGNEE");

  // O operador mora na URL para sobreviver ao reload e à troca de tela.
  const assignedToId = searchParams.get("assignedToId") ?? "";

  const view: ServiceOrdersView = pathname.endsWith("/list") ? "list" : "board";

  function handleChangeOperator(value: string) {
    setSearchParams(
      (previous) => {
        const next = new URLSearchParams(previous);

        if (value === "ALL") next.delete("assignedToId");
        else next.set("assignedToId", value);

        // "Somente sem operador" (filtro da lista) contradiz um operador escolhido.
        next.delete("onlyUnassigned");

        return next;
      },
      { replace: true },
    );
  }

  function handleChangeView(nextView: ServiceOrdersView) {
    navigate({
      pathname:
        nextView === "list"
          ? `/service-orders/${serviceId}/list`
          : `/service-orders/${serviceId}`,
      // Preserva só o operador: os filtros da lista não fazem sentido no board.
      search: assignedToId
        ? `?${new URLSearchParams({ assignedToId })}`
        : "",
    });
  }

  function handleBack() {
    navigate("/service-orders");
  }

  function handleCreate() {
    navigate(`/service-orders/new?serviceId=${serviceId}`);
  }

  return {
    serviceId,
    service,
    isLoadingService,
    operatorOptions: operators.map((operator) => ({
      value: operator.id,
      label: operator.name,
    })),
    assignedToId,
    view,
    handleChangeOperator,
    handleChangeView,
    handleBack,
    handleCreate,
  };
}
