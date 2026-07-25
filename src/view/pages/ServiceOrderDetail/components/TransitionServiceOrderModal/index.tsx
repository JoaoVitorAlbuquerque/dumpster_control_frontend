import { cn } from "../../../../../app/utils/cn";
import { Modal } from "../../../../components/Modal";
import { FormTextarea } from "../../../../components/FormTextarea";
import { Button } from "../../../../components/Button";
import type { ValidTransition } from "../../useServiceOrderDetailController";
import { useTransitionServiceOrderModalController } from "./useTransitionServiceOrderModalController";

interface TransitionServiceOrderModalProps {
  orderId: string;
  validTransitions: ValidTransition[];
  onClose(): void;
}

export function TransitionServiceOrderModal({
  orderId,
  validTransitions,
  onClose,
}: TransitionServiceOrderModalProps) {
  const { toStateId, setToStateId, note, setNote, isLoading, handleSubmit } =
    useTransitionServiceOrderModalController(orderId, onClose);

  return (
    <Modal title="Avançar status" open onClose={onClose}>
      <div className="space-y-3">
        <span className="text-sm font-semibold text-gray-700">
          Próximo estado
        </span>

        <div className="flex flex-col gap-2">
          {validTransitions.map((transition) => (
            <button
              key={transition.toStateId}
              type="button"
              onClick={() => setToStateId(transition.toStateId)}
              className={cn(
                "w-full text-left p-3 rounded-md border transition-colors cursor-pointer",
                toStateId === transition.toStateId
                  ? "border-teal-600 bg-teal-50 font-semibold text-teal-800"
                  : "border-gray-300 hover:bg-gray-50",
              )}
            >
              {transition.toStateName}
            </button>
          ))}
        </div>

        <FormTextarea
          name="note"
          label="Observação (opcional)"
          placeholder="Digite aqui..."
          value={note}
          onChange={(event) => setNote(event.target.value)}
        />
      </div>

      <Button
        className="w-full mt-8"
        isLoading={isLoading}
        disabled={isLoading}
        onClick={handleSubmit}
      >
        Confirmar
      </Button>
    </Modal>
  );
}
