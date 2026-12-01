import { Modal } from "../../../../components/Modal";
import { FormTextarea } from "../../../../components/FormTextarea";
import { Button } from "../../../../components/Button";
import type { ServiceOrderDivergence } from "../../../../../app/entities/ServiceOrder";
import { useDivergenceFormModalController } from "./useDivergenceFormModalController";

interface DivergenceFormModalProps {
  orderId: string;
  /** Presente = resolvendo esta divergência; ausente = abrindo uma nova. */
  divergence?: ServiceOrderDivergence;
  onClose(): void;
}

export function DivergenceFormModal({
  orderId,
  divergence,
  onClose,
}: DivergenceFormModalProps) {
  const { text, setText, isResolving, isLoading, handleSubmit } =
    useDivergenceFormModalController(orderId, divergence, onClose);

  return (
    <Modal
      title={isResolving ? "Resolver divergência" : "Sinalizar divergência"}
      open
      onClose={onClose}
    >
      <div className="space-y-3">
        {isResolving && divergence && (
          <div className="rounded-lg bg-gray-50 border border-gray-200 px-3 py-2">
            <p className="text-xs text-gray-500">Pendência registrada</p>
            <p className="text-sm text-gray-800">{divergence.reason}</p>
          </div>
        )}

        <FormTextarea
          name={isResolving ? "resolution" : "reason"}
          label={
            isResolving
              ? "Como foi resolvida (opcional)"
              : "O que impede a OS de seguir *"
          }
          placeholder={
            isResolving
              ? "Contato refeito com o solicitante; endereço corrigido..."
              : "Endereço não localizado; morador informou número errado..."
          }
          value={text}
          onChange={(event) => setText(event.target.value)}
        />

        {!isResolving && (
          <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
            Enquanto houver divergência aberta, a OS não avança de status. Só o
            cancelamento continua permitido.
          </p>
        )}
      </div>

      <Button
        className="w-full mt-8"
        isLoading={isLoading}
        disabled={isLoading}
        onClick={handleSubmit}
      >
        {isResolving ? "Resolver e destravar" : "Registrar divergência"}
      </Button>
    </Modal>
  );
}
