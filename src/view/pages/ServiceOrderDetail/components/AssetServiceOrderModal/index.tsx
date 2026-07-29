import { Modal } from "../../../../components/Modal";
import { Select } from "../../../../components/Select";
import { Button } from "../../../../components/Button";
import { useAssetServiceOrderModalController } from "./useAssetServiceOrderModalController";

interface AssetServiceOrderModalProps {
  orderId: string;
  serviceId: string;
  /** Já existe ativo na OS — o texto muda para "trocar". */
  isReplacing: boolean;
  onClose(): void;
}

export function AssetServiceOrderModal({
  orderId,
  serviceId,
  isReplacing,
  onClose,
}: AssetServiceOrderModalProps) {
  const {
    assetId,
    setAssetId,
    assetOptions,
    isLoadingAssets,
    isLoading,
    handleAssign,
  } = useAssetServiceOrderModalController(orderId, serviceId, onClose);

  return (
    <Modal
      title={isReplacing ? "Trocar ativo" : "Atribuir ativo"}
      open
      onClose={onClose}
    >
      <div className="space-y-2">
        <p className="text-sm text-gray-600">
          Só aparecem ativos da categoria exigida pelo serviço e que estão
          livres agora.
          {isReplacing && " O ativo atual será liberado automaticamente."}
        </p>

        <Select
          placeholder={
            isLoadingAssets
              ? "Carregando ativos disponíveis..."
              : "Ativo disponível *"
          }
          onChange={setAssetId}
          value={assetId}
          options={assetOptions}
        />

        {!isLoadingAssets && assetOptions.length === 0 && (
          <p className="text-sm text-gray-500">
            Nenhum ativo disponível para este serviço no momento.
          </p>
        )}
      </div>

      <Button
        className="w-full mt-8"
        isLoading={isLoading}
        disabled={isLoading || assetOptions.length === 0}
        onClick={handleAssign}
      >
        {isReplacing ? "Trocar" : "Atribuir"}
      </Button>
    </Modal>
  );
}
