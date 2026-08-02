import { useState } from "react";
import { PlusIcon } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { assetsService } from "../../../../app/services/assetsService";
import { useFuelings } from "../../../../app/hooks/useAssetFinance";
import { getApiErrorMessage } from "../../../../app/utils/getApiErrorMessage";
import { formatDate } from "../../../../app/utils/formatDate";
import type { Asset } from "../../../../app/entities/Asset";
import { Button } from "../../../components/Button";
import { Input } from "../../../components/Input";
import { Modal } from "../../../components/Modal";
import { Spinner } from "../../../components/Spinner";

const currency = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export function AssetFuelingTab({ asset }: { asset: Asset }) {
  const [isOpen, setIsOpen] = useState(false);
  const { fuelings, isLoading } = useFuelings(asset.id);

  const isVehicle = asset.kind === "VEHICLE";
  const meterLabel = isVehicle ? "km" : "h";

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <p className="text-sm text-gray-500">
          Cada lançamento atualiza o {isVehicle ? "odômetro" : "horímetro"} do
          ativo.
        </p>

        <Button type="button" onClick={() => setIsOpen(true)}>
          <div className="flex items-center gap-1">
            <PlusIcon className="w-4 h-4" />
            <span>Abastecimento</span>
          </div>
        </Button>
      </div>

      {isLoading && (
        <div className="py-10 flex items-center justify-center">
          <Spinner className="w-6 h-6" />
        </div>
      )}

      {!isLoading && fuelings.length === 0 && (
        <p className="text-center text-gray-500 py-10">
          Nenhum abastecimento registrado.
        </p>
      )}

      <div className="space-y-2">
        {fuelings.map((item) => (
          <div key={item.id} className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex items-start justify-between gap-2 flex-wrap">
              <div>
                <p className="font-semibold text-gray-800">
                  {item.liters} L · {currency.format(item.totalCost)}
                </p>
                <p className="text-sm text-gray-500">
                  {formatDate(new Date(item.filledAt))} ·{" "}
                  {currency.format(item.pricePerLiter)}/L
                  {item.supplier && ` · ${item.supplier}`}
                </p>
              </div>

              <div className="text-right">
                <p className="text-sm text-gray-700">
                  {item.meterReading.toLocaleString("pt-BR")} {meterLabel}
                </p>

                {/*
                  Consumo só existe entre dois tanques cheios: com tanque
                  parcial não se sabe quanto restou, então qualquer número
                  seria inventado.
                */}
                <p
                  className="text-xs text-gray-500"
                  title={
                    item.fullTank
                      ? undefined
                      : "Consumo só é calculado entre dois abastecimentos de tanque cheio."
                  }
                >
                  {isVehicle
                    ? item.kmPerLiter != null
                      ? `${item.kmPerLiter} km/L`
                      : "— km/L"
                    : item.hoursPerLiter != null
                      ? `${item.hoursPerLiter} h/L`
                      : "— h/L"}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {isOpen && (
        <FuelingModal asset={asset} onClose={() => setIsOpen(false)} />
      )}
    </div>
  );
}

function FuelingModal({
  asset,
  onClose,
}: {
  asset: Asset;
  onClose(): void;
}) {
  const [filledAt, setFilledAt] = useState("");
  const [liters, setLiters] = useState("");
  const [pricePerLiter, setPricePerLiter] = useState("");
  const [meterReading, setMeterReading] = useState("");
  const [fullTank, setFullTank] = useState(true);
  const [supplier, setSupplier] = useState("");

  const queryClient = useQueryClient();
  const isVehicle = asset.kind === "VEHICLE";
  // Veículo mede em km (odômetro), maquinário em horas (horímetro).
  const currentMeter = isVehicle
    ? asset.vehicle?.odometer
    : asset.machine?.hourMeter;

  const { mutateAsync, isPending: isLoading } = useMutation({
    mutationFn: async () =>
      assetsService.createFueling({
        assetId: asset.id,
        filledAt: new Date(filledAt).toISOString(),
        liters: Number(liters.replace(",", ".")),
        pricePerLiter: Number(pricePerLiter.replace(",", ".")),
        meterReading: Number(meterReading),
        fullTank,
        supplier: supplier || undefined,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["assets"] });
    },
  });

  async function handleSubmit() {
    if (!filledAt || !liters || !pricePerLiter || !meterReading) {
      toast.error("Preencha data, litros, preço e leitura do medidor.");
      return;
    }

    try {
      await mutateAsync();
      toast.success("Abastecimento registrado!");
      onClose();
    } catch (error) {
      // A leitura não pode ser menor que a atual do ativo — a API devolve 400.
      toast.error(
        getApiErrorMessage(error, "Erro ao registrar o abastecimento."),
      );
    }
  }

  return (
    <Modal title="Novo abastecimento" open onClose={onClose}>
      <div className="space-y-2">
        <Input
          name="filledAt"
          type="datetime-local"
          placeholder="Data/hora *"
          value={filledAt}
          onChange={(event) => setFilledAt(event.target.value)}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <Input
            name="liters"
            type="number"
            step="0.001"
            placeholder="Litros *"
            value={liters}
            onChange={(event) => setLiters(event.target.value)}
          />

          <Input
            name="pricePerLiter"
            type="number"
            step="0.001"
            placeholder="Preço por litro *"
            value={pricePerLiter}
            onChange={(event) => setPricePerLiter(event.target.value)}
          />
        </div>

        <Input
          name="meterReading"
          type="number"
          placeholder={
            isVehicle ? "Odômetro (km) *" : "Horímetro (h) *"
          }
          value={meterReading}
          onChange={(event) => setMeterReading(event.target.value)}
        />

        <p className="text-xs text-gray-500">
          Leitura atual do ativo:{" "}
          {currentMeter != null
            ? `${currentMeter.toLocaleString("pt-BR")} ${isVehicle ? "km" : "h"}`
            : "não informada"}
          . A nova leitura não pode ser menor.
        </p>

        <Input
          name="supplier"
          placeholder="Posto/fornecedor"
          value={supplier}
          onChange={(event) => setSupplier(event.target.value)}
        />

        <label className="flex items-center gap-2 text-sm text-gray-700 pt-1">
          <input
            type="checkbox"
            className="w-4 h-4 accent-teal-600"
            checked={fullTank}
            onChange={(event) => setFullTank(event.target.checked)}
          />
          Tanque completado
        </label>

        <p className="text-xs text-gray-500">
          O consumo só é calculado entre dois abastecimentos de tanque cheio. O
          custo total é calculado pelo sistema.
        </p>
      </div>

      <Button
        className="w-full mt-8"
        isLoading={isLoading}
        disabled={isLoading}
        onClick={handleSubmit}
      >
        Registrar
      </Button>
    </Modal>
  );
}
