import { Modal } from "../../../../components/Modal";
import { DatePickerInput } from "../../../../components/DatePickerInput";
import { Select } from "../../../../components/Select";
import { Button } from "../../../../components/Button";
import { useCreateReportJobModalController } from "./useCreateReportJobModalController";

interface CreateReportJobModalProps {
  onClose(): void;
  onCreated(jobId: string): void;
}

export function CreateReportJobModal({
  onClose,
  onCreated,
}: CreateReportJobModalProps) {
  const {
    startDate,
    setStartDate,
    endDate,
    setEndDate,
    status,
    setStatus,
    statusOptions,
    isLoading,
    handleSubmit,
  } = useCreateReportJobModalController(onCreated, onClose);

  return (
    <Modal title="Gerar relatório" open onClose={onClose}>
      <div className="text-[#343a40] space-y-4">
        <div>
          <span className="text-lg tracking-[-1px] font-bold">
            Solicitações em Excel
          </span>

          <p className="text-sm text-gray-600 mt-1">
            Gera uma planilha com as solicitações do período e status
            selecionados (todos os filtros são opcionais).
          </p>
        </div>

        <div className="flex w-full items-center justify-between gap-2">
          <div className="flex flex-col gap-1 flex-1">
            <span className="font-semibold">Data inicial:</span>
            <DatePickerInput value={startDate} onChange={setStartDate} />
          </div>

          <div className="flex flex-col gap-1 flex-1">
            <span className="font-semibold">Data final:</span>
            <DatePickerInput value={endDate} onChange={setEndDate} />
          </div>
        </div>

        <div>
          <span className="font-semibold">Status:</span>

          <div className="mt-2">
            <Select
              placeholder="Selecione o status"
              onChange={(value) => setStatus(value as typeof status)}
              value={status}
              options={statusOptions}
            />
          </div>
        </div>
      </div>

      <Button
        className="w-full mt-10"
        isLoading={isLoading}
        disabled={isLoading}
        onClick={handleSubmit}
      >
        Gerar relatório
      </Button>
    </Modal>
  );
}
