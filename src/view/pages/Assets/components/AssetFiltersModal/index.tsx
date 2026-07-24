import { Modal } from "../../../../components/Modal";
import { Select } from "../../../../components/Select";
import { Button } from "../../../../components/Button";
import type { AssetFilters } from "../../../../../app/services/assetsService/getAll";
import type { AssetKind, AssetStatus } from "../../../../../app/entities/Asset";
import { useAssetFiltersModalController } from "./useAssetFiltersModalController";

interface AssetFiltersModalProps {
  open: boolean;
  onClose(): void;
  onApplyFilters(filters: Omit<AssetFilters, "search">): void;
  initialFilters: Omit<AssetFilters, "search">;
}

export function AssetFiltersModal({
  open,
  onClose,
  onApplyFilters,
  initialFilters,
}: AssetFiltersModalProps) {
  const {
    kind,
    setKind,
    status,
    setStatus,
    categoryId,
    setCategoryId,
    categoryOptions,
    kindOptions,
    statusOptions,
  } = useAssetFiltersModalController(initialFilters);

  return (
    <Modal open={open} onClose={onClose} title="Filtros">
      <div className="space-y-4">
        <div>
          <span className="font-semibold text-[#343a40]">Tipo</span>

          <div className="mt-2">
            <Select
              placeholder="Selecione o tipo"
              onChange={(value) => setKind(value as AssetKind)}
              value={kind}
              options={kindOptions}
            />
          </div>
        </div>

        <div>
          <span className="font-semibold text-[#343a40]">Status</span>

          <div className="mt-2">
            <Select
              placeholder="Selecione o status"
              onChange={(value) => setStatus(value as AssetStatus)}
              value={status}
              options={statusOptions}
            />
          </div>
        </div>

        <div>
          <span className="font-semibold text-[#343a40]">Categoria</span>

          <div className="mt-2">
            <Select
              placeholder="Selecione a categoria"
              onChange={setCategoryId}
              value={categoryId}
              options={categoryOptions}
            />
          </div>
        </div>
      </div>

      <Button
        className="w-full mt-10"
        onClick={() => onApplyFilters({ kind, status, categoryId })}
      >
        Aplicar Filtros
      </Button>
    </Modal>
  );
}
