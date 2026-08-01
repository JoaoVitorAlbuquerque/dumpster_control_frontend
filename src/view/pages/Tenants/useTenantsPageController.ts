import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTenants } from "../../../app/hooks/useTenants";
import type { Tenant } from "../../../app/entities/Tenant";

export function useTenantsPageController() {
  const { tenants, isLoading } = useTenants();
  const navigate = useNavigate();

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

  function handleOpenDetail(tenant: Tenant) {
    navigate(`/tenants/${tenant.id}`);
  }

  return {
    tenants,
    isLoading,
    handleOpenDetail,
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
