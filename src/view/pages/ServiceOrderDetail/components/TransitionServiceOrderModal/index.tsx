import { TriangleAlert } from "lucide-react";
import { cn } from "../../../../../app/utils/cn";
import { Modal } from "../../../../components/Modal";
import { FormTextarea } from "../../../../components/FormTextarea";
import { Button } from "../../../../components/Button";
import type { ValidTransition } from "../../useServiceOrderDetailController";
import { useTransitionServiceOrderModalController } from "./useTransitionServiceOrderModalController";

interface TransitionServiceOrderModalProps {
  orderId: string;
  validTransitions: ValidTransition[];
  /** Com divergência aberta a API recusa tudo, menos o cancelamento. */
  hasOpenDivergence: boolean;
  onClose(): void;
}

export function TransitionServiceOrderModal({
  orderId,
  validTransitions,
  hasOpenDivergence,
  onClose,
}: TransitionServiceOrderModalProps) {
  const {
    toStateId,
    setToStateId,
    note,
    setNote,
    isLoading,
    isCancelling,
    handleSubmit,
  } = useTransitionServiceOrderModalController(
    orderId,
    validTransitions,
    onClose,
  );

  return (
    <Modal title="Avançar status" open onClose={onClose}>
      <div className="space-y-3">
        {hasOpenDivergence && (
          <p className="flex items-start gap-2 text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
            <TriangleAlert className="w-3.5 h-3.5 mt-0.5 shrink-0" />
            <span>
              Esta OS tem divergência em aberto. Resolva a pendência para
              avançar — só o cancelamento é aceito enquanto isso.
            </span>
          </p>
        )}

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
          label={
            isCancelling ? "Motivo do cancelamento *" : "Observação (opcional)"
          }
          placeholder={
            isCancelling
              ? "Explique por que a solicitação está sendo cancelada..."
              : "Digite aqui..."
          }
          value={note}
          onChange={(event) => setNote(event.target.value)}
        />

        {isCancelling && (
          <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
            O motivo é enviado por e-mail ao solicitante, quando ele informou um
            endereço de e-mail.
          </p>
        )}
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
