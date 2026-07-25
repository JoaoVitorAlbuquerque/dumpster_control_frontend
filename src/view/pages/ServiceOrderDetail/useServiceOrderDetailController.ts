import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useServiceOrder } from "../../../app/hooks/useServiceOrder";
import { useService } from "../../../app/hooks/useService";
import { useWorkflow } from "../../../app/hooks/useWorkflow";
import { useAuth } from "../../../app/hooks/useAuth";

export interface ValidTransition {
  toStateId: string;
  toStateName: string;
}

export function useServiceOrderDetailController() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { role } = useAuth();

  const { serviceOrder, isLoading: isLoadingOrder } = useServiceOrder(id);
  const { service } = useService(serviceOrder?.service.id);
  const { workflow } = useWorkflow(service?.workflowId);

  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [isTransitionModalOpen, setIsTransitionModalOpen] = useState(false);

  const currentStateId = serviceOrder?.currentState.id;

  const validTransitions: ValidTransition[] = (workflow?.transitions ?? [])
    .filter((transition) => transition.fromStateId === currentStateId)
    .filter(
      (transition) =>
        !transition.allowedRoles?.length ||
        (role && transition.allowedRoles.includes(role)),
    )
    .map((transition) => {
      const toState = workflow?.states?.find(
        (state) => state.id === transition.toStateId,
      );

      return {
        toStateId: transition.toStateId,
        toStateName: toState?.name ?? transition.toStateId,
      };
    });

  function handleBack() {
    navigate("/service-orders");
  }

  function handleOpenAssignModal() {
    setIsAssignModalOpen(true);
  }

  function handleCloseAssignModal() {
    setIsAssignModalOpen(false);
  }

  function handleOpenTransitionModal() {
    setIsTransitionModalOpen(true);
  }

  function handleCloseTransitionModal() {
    setIsTransitionModalOpen(false);
  }

  return {
    id: id!,
    serviceOrder,
    isLoading: isLoadingOrder,
    validTransitions,
    isAssignModalOpen,
    handleOpenAssignModal,
    handleCloseAssignModal,
    isTransitionModalOpen,
    handleOpenTransitionModal,
    handleCloseTransitionModal,
    handleBack,
  };
}
