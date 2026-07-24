import type { Service } from "../../../../../app/entities/Service";
import { ConfirmModal } from "../../../../components/ConfirmModal";
import { useDeactivateServiceModalController } from "./useDeactivateServiceModalController";

interface DeactivateServiceModalProps {
  onClose(): void;
  service: Service | null;
}

export function DeactivateServiceModal({
  onClose,
  service,
}: DeactivateServiceModalProps) {
  const { handleDeactivate, isLoading } = useDeactivateServiceModalController(
    onClose,
    service,
  );

  return (
    <ConfirmModal
      title="Tem certeza que deseja desativar o serviço?"
      description="O serviço deixará de ficar disponível (inclusive no portal do cidadão, se aplicável)."
      onClose={onClose}
      onConfirm={handleDeactivate}
      isLoading={isLoading}
    />
  );
}
