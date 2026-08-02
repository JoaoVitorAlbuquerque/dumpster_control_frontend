import { useState } from "react";
import { PlusIcon, Trash2 } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { assetsService } from "../../../../app/services/assetsService";
import { useAssetExpenses } from "../../../../app/hooks/useAssetFinance";
import {
  EXPENSE_CATEGORY_LABELS,
  expenseCategoryOptions,
} from "../../../../app/config/maintenanceOptions";
import { getApiErrorMessage } from "../../../../app/utils/getApiErrorMessage";
import { formatDate } from "../../../../app/utils/formatDate";
import type { ExpenseCategoryValue } from "../../../../app/entities/AssetCosts";
import { Button } from "../../../components/Button";
import { Input } from "../../../components/Input";
import { Select } from "../../../components/Select";
import { Modal } from "../../../components/Modal";
import { Spinner } from "../../../components/Spinner";

const currency = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export function AssetExpensesTab({ assetId }: { assetId: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const { expenses, isLoading } = useAssetExpenses(assetId);
  const queryClient = useQueryClient();

  const { mutateAsync: removeAsync } = useMutation({
    mutationFn: async (expenseId: string) =>
      assetsService.removeExpense({ assetId, expenseId }),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["assets", assetId] }),
  });

  async function handleRemove(expenseId: string) {
    try {
      await removeAsync(expenseId);
      toast.success("Despesa removida.");
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Erro ao remover a despesa."));
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <p className="text-sm text-gray-500">
          IPVA, seguro, multas e pneus — sem eles o custo do ativo fica
          subestimado.
        </p>

        <Button type="button" onClick={() => setIsOpen(true)}>
          <div className="flex items-center gap-1">
            <PlusIcon className="w-4 h-4" />
            <span>Despesa</span>
          </div>
        </Button>
      </div>

      {isLoading && (
        <div className="py-10 flex items-center justify-center">
          <Spinner className="w-6 h-6" />
        </div>
      )}

      {!isLoading && expenses.length === 0 && (
        <p className="text-center text-gray-500 py-10">
          Nenhuma despesa lançada.
        </p>
      )}

      <div className="space-y-2">
        {expenses.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl p-4 shadow-sm flex items-start justify-between gap-3"
          >
            <div className="min-w-0">
              <p className="font-semibold text-gray-800">
                {EXPENSE_CATEGORY_LABELS[item.category]} ·{" "}
                {currency.format(item.amount)}
              </p>

              <p className="text-sm text-gray-500">
                {formatDate(new Date(item.incurredAt))}
                {item.supplier && ` · ${item.supplier}`}
                {item.documentNumber && ` · ${item.documentNumber}`}
              </p>

              {item.description && (
                <p className="text-sm text-gray-600">{item.description}</p>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleRemove(item.id)}
              className="cursor-pointer text-[#c92a2a] shrink-0"
              title="Remover despesa"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {isOpen && (
        <ExpenseModal assetId={assetId} onClose={() => setIsOpen(false)} />
      )}
    </div>
  );
}

function ExpenseModal({
  assetId,
  onClose,
}: {
  assetId: string;
  onClose(): void;
}) {
  const [category, setCategory] = useState<ExpenseCategoryValue>("LICENSING");
  const [amount, setAmount] = useState("");
  const [incurredAt, setIncurredAt] = useState("");
  const [description, setDescription] = useState("");
  const [supplier, setSupplier] = useState("");
  const [documentNumber, setDocumentNumber] = useState("");

  const queryClient = useQueryClient();

  const { mutateAsync, isPending: isLoading } = useMutation({
    mutationFn: async () =>
      assetsService.createExpense({
        assetId,
        category,
        amount: Number(amount.replace(",", ".")),
        incurredAt: new Date(incurredAt).toISOString(),
        description: description || undefined,
        supplier: supplier || undefined,
        documentNumber: documentNumber || undefined,
      }),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["assets", assetId] }),
  });

  async function handleSubmit() {
    if (!amount || !incurredAt) {
      toast.error("Informe o valor e a data.");
      return;
    }

    try {
      await mutateAsync();
      toast.success("Despesa lançada!");
      onClose();
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Erro ao lançar a despesa."));
    }
  }

  return (
    <Modal title="Nova despesa" open onClose={onClose}>
      <div className="space-y-2">
        <Select
          placeholder="Categoria *"
          value={category}
          onChange={(value) => setCategory(value as ExpenseCategoryValue)}
          options={expenseCategoryOptions}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <Input
            name="amount"
            type="number"
            step="0.01"
            placeholder="Valor *"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
          />

          <Input
            name="incurredAt"
            type="date"
            placeholder="Data *"
            value={incurredAt}
            onChange={(event) => setIncurredAt(event.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <Input
            name="supplier"
            placeholder="Fornecedor"
            value={supplier}
            onChange={(event) => setSupplier(event.target.value)}
          />

          <Input
            name="documentNumber"
            placeholder="Nº do documento"
            value={documentNumber}
            onChange={(event) => setDocumentNumber(event.target.value)}
          />
        </div>

        <Input
          name="description"
          placeholder="Descrição"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />
      </div>

      <Button
        className="w-full mt-8"
        isLoading={isLoading}
        disabled={isLoading}
        onClick={handleSubmit}
      >
        Lançar despesa
      </Button>
    </Modal>
  );
}
