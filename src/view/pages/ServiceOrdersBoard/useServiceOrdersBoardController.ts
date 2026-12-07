import { useNavigate, useOutletContext } from "react-router-dom";
import { useService } from "../../../app/hooks/useService";
import { useWorkflow } from "../../../app/hooks/useWorkflow";
import { useServiceOrders } from "../../../app/hooks/useServiceOrders";
import type { ServiceOrder } from "../../../app/entities/ServiceOrder";
import type { ServiceOrdersWorkspaceContext } from "../ServiceOrdersWorkspace/useServiceOrdersWorkspaceController";

const BOARD_LIMIT = 200;

export function useServiceOrdersBoardController() {
  const navigate = useNavigate();
  const { serviceId, assignedToId } =
    useOutletContext<ServiceOrdersWorkspaceContext>();

  const { service } = useService(serviceId);
  const { workflow, isLoading: isLoadingWorkflow } = useWorkflow(
    service?.workflowId,
  );
  const { serviceOrders, isLoading: isLoadingOrders } = useServiceOrders(
    { serviceId, assignedToId: assignedToId || undefined },
    1,
    BOARD_LIMIT,
  );

  const orderedStates = [...(workflow?.states ?? [])].sort(
    (a, b) => a.order - b.order,
  );

  const ordersByStateId = new Map<string, ServiceOrder[]>();
  serviceOrders.forEach((order) => {
    const list = ordersByStateId.get(order.currentState.id) ?? [];
    list.push(order);
    ordersByStateId.set(order.currentState.id, list);
  });

  function handleView(order: ServiceOrder) {
    navigate(`/service-orders/detail/${order.id}`);
  }

  return {
    orderedStates,
    ordersByStateId,
    isLoading: isLoadingWorkflow || isLoadingOrders,
    handleView,
  };
}
