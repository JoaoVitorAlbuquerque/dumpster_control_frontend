import { Modal } from "../../../../components/Modal";
import { Select } from "../../../../components/Select";
import { Button } from "../../../../components/Button";
import { useAssignServiceOrderModalController } from "./useAssignServiceOrderModalController";

interface AssignServiceOrderModalProps {
  orderId: string;
  onClose(): void;
}

export function AssignServiceOrderModal({
  orderId,
  onClose,
}: AssignServiceOrderModalProps) {
  const {
    assignedToId,
    setAssignedToId,
    accounts,
    isLoadingAccounts,
    isLoading,
    handleSubmit,
  } = useAssignServiceOrderModalController(orderId, onClose);

  return (
    <Modal title="Atribuir a um operador" open onClose={onClose}>
      <div className="space-y-2">
        <Select
          placeholder={
            isLoadingAccounts ? "Carregando operadores..." : "Operador *"
          }
          value={assignedToId}
          onChange={setAssignedToId}
          disabled={isLoadingAccounts}
          options={accounts.map((account) => ({
            value: account.id,
            label: account.name,
          }))}
        />
      </div>

      <Button
        className="w-full mt-8"
        isLoading={isLoading}
        disabled={isLoading || isLoadingAccounts}
        onClick={handleSubmit}
      >
        Atribuir
      </Button>
    </Modal>
  );
}
