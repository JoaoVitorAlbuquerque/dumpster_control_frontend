import { useState } from "react";
import { useTenants } from "../../../app/hooks/useTenants";
import type { Tenant } from "../../../app/entities/Tenant";

export function useTenantsPageController() {
  const { tenants, isLoading } = useTenants();

  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [tenantBeingEdited, setTenantBeingEdited] = useState<Tenant | null>(
    null,
  );
  const [tenantBeingDeactivated, setTenantBeingDeactivated] =
    useState<Tenant | null>(null);

  function handleOpenCreateModal() {
    setTenantBeingEdited(null);
    setIsFormModalOpen(true);
  }

  function handleOpenEditModal(tenant: Tenant) {
    setTenantBeingEdited(tenant);
    setIsFormModalOpen(true);
  }

  function handleCloseFormModal() {
    setIsFormModalOpen(false);
    setTenantBeingEdited(null);
  }

  function handleOpenDeactivateModal(tenant: Tenant) {
    setTenantBeingDeactivated(tenant);
  }

  function handleCloseDeactivateModal() {
    setTenantBeingDeactivated(null);
  }

  return {
    tenants,
    isLoading,
    isFormModalOpen,
    tenantBeingEdited,
    tenantBeingDeactivated,
    handleOpenCreateModal,
    handleOpenEditModal,
    handleCloseFormModal,
    handleOpenDeactivateModal,
    handleCloseDeactivateModal,
  };
}
