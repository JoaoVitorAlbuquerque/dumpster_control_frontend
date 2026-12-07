import { cn } from "../../../../../app/utils/cn";
import { Button } from "../../../../components/Button";
import { DatePickerInput } from "../../../../components/DatePickerInput";
import { Modal } from "../../../../components/Modal";
import { Select } from "../../../../components/Select";
import type { ServiceOrdersListFilters } from "../../useServiceOrdersListController";
import { useFiltersModal } from "./useFiltersModal";

interface FiltersModalProps {
  onClose(): void;
  onApplyFilters(filters: ServiceOrdersListFilters): void;
  initialFilters: ServiceOrdersListFilters;
  stateOptions: { value: string; label: string }[];
}

/** Montado a cada abertura (`{isOpen && <FiltersModal />}`) para ler os filtros atuais. */
export function FiltersModal({
  onClose,
  onApplyFilters,
  initialFilters,
  stateOptions,
}: FiltersModalProps) {
  const {
    selectedStartDate,
    selectedEndDate,
    selectedStateId,
    onlyUnassigned,
    handleChangeStartDate,
    handleChangeEndDate,
    handleSelectedState,
    toggleOnlyUnassigned,
  } = useFiltersModal(initialFilters);

  return (
    <Modal open onClose={onClose} title="Filtros">
      <div className="mt-2 text-[#343a40]">
        <span className="text-lg tracking-[-1px] font-bold">Data</span>

        <div className="flex w-full items-center justify-between gap-2">
          <div className="flex flex-col gap-1 flex-1">
            <span className="font-semibold">Data inicial:</span>
            <DatePickerInput
              value={selectedStartDate}
              onChange={handleChangeStartDate}
            />
          </div>

          <div className="flex flex-col gap-1 flex-1">
            <span className="font-semibold">Data final:</span>
            <DatePickerInput
              value={selectedEndDate}
              onChange={handleChangeEndDate}
            />
          </div>
        </div>

        <div className="mt-6">
          <span className="text-lg tracking-[-1px] font-bold">Operador</span>

          <button
            type="button"
            onClick={toggleOnlyUnassigned}
            className={cn(
              "mt-2 w-full p-2 rounded-md transition-colors font-medium cursor-pointer",
              onlyUnassigned ? "bg-teal-700" : "bg-gray-200 hover:bg-gray-100",
            )}
          >
            <span className={cn(onlyUnassigned ? "text-white" : "text-gray-800")}>
              {onlyUnassigned
                ? "Filtrando: sem operador"
                : "Somente OS sem operador"}
            </span>
          </button>
        </div>

        <div className="mt-6">
          <span className="text-lg tracking-[-1px] font-bold">Status</span>

          <div className="space-y-2 mt-2">
            <Select
              placeholder="Selecione o status"
              onChange={handleSelectedState}
              value={selectedStateId ?? "ALL"}
              options={[{ value: "ALL", label: "Todos os status" }, ...stateOptions]}
            />
          </div>
        </div>
      </div>

      <Button
        className="w-full mt-10"
        onClick={() =>
          onApplyFilters({
            startDate: selectedStartDate,
            endDate: selectedEndDate,
            stateId: selectedStateId,
            onlyUnassigned,
          })
        }
      >
        Aplicar Filtros
      </Button>
    </Modal>
  );
}
