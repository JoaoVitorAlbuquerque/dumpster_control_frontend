import { Modal } from "../../../../components/Modal";
import { Input } from "../../../../components/Input";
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
  const { assignedToId, setAssignedToId, isLoading, handleSubmit } =
    useAssignServiceOrderModalController(orderId, onClose);

  return (
    <Modal title="Atribuir a um operador" open onClose={onClose}>
      <div className="space-y-2">
        <p className="text-sm text-gray-600">
          Ainda não há uma busca de operadores disponível — cole aqui o ID
          (UUID) da conta do operador.
        </p>

        <Input
          name="assignedToId"
          placeholder="ID do operador *"
          value={assignedToId}
          onChange={(event) => setAssignedToId(event.target.value)}
        />
      </div>

      <Button
        className="w-full mt-8"
        isLoading={isLoading}
        disabled={isLoading}
        onClick={handleSubmit}
      >
        Atribuir
      </Button>
    </Modal>
  );
}
