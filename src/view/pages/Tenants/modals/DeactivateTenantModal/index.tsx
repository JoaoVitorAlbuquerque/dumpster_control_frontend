import type { Tenant } from "../../../../../app/entities/Tenant";
import { ConfirmModal } from "../../../../components/ConfirmModal";
import { useDeactivateTenantModalController } from "./useDeactivateTenantModalController";

interface DeactivateTenantModalProps {
  onClose(): void;
  tenant: Tenant | null;
}

export function DeactivateTenantModal({
  onClose,
  tenant,
}: DeactivateTenantModalProps) {
  const { handleDeactivate, isLoading } = useDeactivateTenantModalController(
    onClose,
    tenant,
  );

  return (
    <ConfirmModal
      title="Tem certeza que deseja desativar a prefeitura?"
      description="A prefeitura será desativada (soft delete) e deixará de ter acesso à plataforma."
      onClose={onClose}
      onConfirm={handleDeactivate}
      isLoading={isLoading}
    />
  );
}
