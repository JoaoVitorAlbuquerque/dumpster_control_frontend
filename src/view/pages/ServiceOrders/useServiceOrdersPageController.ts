import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useServices } from "../../../app/hooks/useServices";
import { useService } from "../../../app/hooks/useService";
import { useWorkflow } from "../../../app/hooks/useWorkflow";
import { useServiceOrders } from "../../../app/hooks/useServiceOrders";
import type { ServiceOrder } from "../../../app/entities/ServiceOrder";
import { useAccountOptions } from "../../../app/hooks/useAccountOptions";

const BOARD_LIMIT = 200;

export function useServiceOrdersPageController() {
  const navigate = useNavigate();
  const { services } = useServices();
  const { accounts: operators } = useAccountOptions(
    "SERVICE_ORDER_ASSIGNEE",
  );

  const [serviceId, setServiceId] = useState<string>();
  const [assignedToId, setAssignedToId] = useState("");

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

  const serviceOptions = services.map((s) => ({ value: s.id, label: s.name }));

  function handleView(order: ServiceOrder) {
    navigate(`/service-orders/${order.id}`);
  }

  function handleCreate() {
    navigate("/service-orders/new");
  }

  return {
    serviceOptions,
    operatorOptions: operators.map((operator) => ({
      value: operator.id,
      label: operator.name,
    })),
    serviceId,
    setServiceId,
    assignedToId,
    setAssignedToId,
    orderedStates,
    ordersByStateId,
    isLoading: isLoadingWorkflow || isLoadingOrders,
    handleView,
    handleCreate,
  };
}
