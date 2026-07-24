import { useState } from "react";
import { useServices } from "../../../app/hooks/useServices";
import type { Service } from "../../../app/entities/Service";

export function useServicesPageController() {
  const { services, isLoading } = useServices();

  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [serviceBeingEdited, setServiceBeingEdited] =
    useState<Service | null>(null);
  const [serviceBeingDeactivated, setServiceBeingDeactivated] =
    useState<Service | null>(null);

  function handleOpenCreateModal() {
    setServiceBeingEdited(null);
    setIsFormModalOpen(true);
  }

  function handleOpenEditModal(service: Service) {
    setServiceBeingEdited(service);
    setIsFormModalOpen(true);
  }

  function handleCloseFormModal() {
    setIsFormModalOpen(false);
    setServiceBeingEdited(null);
  }

  function handleOpenDeactivateModal(service: Service) {
    setServiceBeingDeactivated(service);
  }

  function handleCloseDeactivateModal() {
    setServiceBeingDeactivated(null);
  }

  return {
    services,
    isLoading,
    isFormModalOpen,
    serviceBeingEdited,
    serviceBeingDeactivated,
    handleOpenCreateModal,
    handleOpenEditModal,
    handleCloseFormModal,
    handleOpenDeactivateModal,
    handleCloseDeactivateModal,
  };
}
