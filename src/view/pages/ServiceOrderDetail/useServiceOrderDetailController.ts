import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import type { ServiceOrderDivergence } from "../../../app/entities/ServiceOrder";
import type { WorkflowStateCategory } from "../../../app/entities/Workflow";
import { useServiceOrder } from "../../../app/hooks/useServiceOrder";
import { useService } from "../../../app/hooks/useService";
import { useWorkflow } from "../../../app/hooks/useWorkflow";
import { useAuth } from "../../../app/hooks/useAuth";
import { serviceOrdersService } from "../../../app/services/serviceOrdersService";
import { getAssetErrorMessage } from "../../../app/utils/getAssetErrorMessage";

export interface ValidTransition {
  toStateId: string;
  toStateName: string;
  /** `CANCELLED` exige motivo (`note`) — é o texto enviado ao solicitante. */
  toStateCategory?: WorkflowStateCategory;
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
  const [isAssetModalOpen, setIsAssetModalOpen] = useState(false);
  const [isDivergenceModalOpen, setIsDivergenceModalOpen] = useState(false);
  const [resolvingDivergence, setResolvingDivergence] =
    useState<ServiceOrderDivergence | null>(null);

  const queryClient = useQueryClient();
  const { isPending: isRemovingAsset, mutateAsync: removeAssetAsync } =
    useMutation({
      mutationFn: async () => serviceOrdersService.removeAsset(id!),
    });

  async function handleRemoveAsset() {
    try {
      await removeAssetAsync();

      queryClient.invalidateQueries({ queryKey: ["service-orders"] });
      toast.success("Ativo removido da OS.");
    } catch (error) {
      toast.error(getAssetErrorMessage(error));
    }
  }

  const currentStateId = serviceOrder?.currentState.id;

  const divergences = serviceOrder?.divergences ?? [];
  const hasOpenDivergence = divergences.some((item) => item.isOpen);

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
        toStateCategory: toState?.category,
      };
    });

  function handleBack() {
    // Volta para o board do serviço da OS; sem o dado, cai no catálogo.
    navigate(
      serviceOrder
        ? `/service-orders/${serviceOrder.service.id}`
        : "/service-orders",
    );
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
    serviceId: serviceOrder?.service.id,
    serviceOrder,
    isLoading: isLoadingOrder,
    validTransitions,
    /** Quando `true`, a OS não avança para execução sem ativo. */
    requiresAsset: service?.requiresAsset ?? false,
    isAssignModalOpen,
    handleOpenAssignModal,
    handleCloseAssignModal,
    isTransitionModalOpen,
    handleOpenTransitionModal,
    handleCloseTransitionModal,
    isAssetModalOpen,
    handleOpenAssetModal: () => setIsAssetModalOpen(true),
    handleCloseAssetModal: () => setIsAssetModalOpen(false),
    handleRemoveAsset,
    isRemovingAsset,
    divergences,
    hasOpenDivergence,
    isDivergenceModalOpen,
    handleOpenDivergenceModal: () => setIsDivergenceModalOpen(true),
    handleCloseDivergenceModal: () => setIsDivergenceModalOpen(false),
    resolvingDivergence,
    setResolvingDivergence,
    handleBack,
  };
}
