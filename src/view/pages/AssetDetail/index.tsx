import { ArrowLeft } from "lucide-react";
import { Button } from "../../components/Button";
import { Spinner } from "../../components/Spinner";
import { SquarePenIcon } from "../../components/icons/SquarePenIcon";
import { AssetKindBadge, AssetStatusBadge } from "../Assets/components/AssetBadges";
import { ASSET_KIND_LABELS } from "../../../app/config/assetOptions";
import { AssetTabs } from "./components/AssetTabs";
import { AssetAttachmentsTab } from "./components/AssetAttachmentsTab";
import { AssetHistoryTab } from "./components/AssetHistoryTab";
import { AssetMaintenanceTab } from "./components/AssetMaintenanceTab";
import { AssetFuelingTab } from "./components/AssetFuelingTab";
import { AssetExpensesTab } from "./components/AssetExpensesTab";
import { AssetCostsTab } from "./components/AssetCostsTab";
import { useAssetDetailController } from "./useAssetDetailController";

function Field({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div>
      <p className="text-xs text-gray-500">{label}</p>
      <p className="text-gray-800 font-medium">{value ?? "-"}</p>
    </div>
  );
}

export function AssetDetailPage() {
  const { id, asset, isLoading, activeTab, setActiveTab, handleEdit, handleBack } =
    useAssetDetailController();

  if (isLoading || !asset) {
    return (
      <div className="flex items-center justify-center py-20">
        <Spinner className="w-6 h-6" />
      </div>
    );
  }

  return (
    <div>
      <button
        type="button"
        onClick={handleBack}
        className="flex items-center gap-1 text-gray-600 hover:text-gray-800 text-sm mb-3 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        Voltar para Ativos
      </button>

      <div className="bg-white rounded-md px-4 py-3 mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-lg font-semibold text-gray-800">
              {asset.name}
            </h1>
            <AssetKindBadge kind={asset.kind} />
            <AssetStatusBadge status={asset.status} />
          </div>
          <p className="text-sm text-gray-500">{asset.code}</p>
        </div>

        <Button
          type="button"
          onClick={handleEdit}
          className="w-full sm:w-auto"
        >
          <div className="flex items-center justify-center gap-1">
            <SquarePenIcon className="w-4 h-4" />
            <span>Editar</span>
          </div>
        </Button>
      </div>

      <div className="bg-white rounded-md px-4 pt-2">
        <AssetTabs
          active={activeTab}
          onChange={setActiveTab}
          kind={asset.kind}
        />

        <div className="py-4">
          {activeTab === "data" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Tipo" value={ASSET_KIND_LABELS[asset.kind]} />
              <Field label="Categoria" value={asset.category?.name} />
              <Field label="Latitude" value={asset.latitude} />
              <Field label="Longitude" value={asset.longitude} />
              <Field
                label="Responsável"
                value={asset.responsible?.name ?? "Não atribuído"}
              />
              <Field label="Descrição" value={asset.description} />

              {asset.vehicle && (
                <>
                  <Field label="Placa" value={asset.vehicle.plate} />
                  <Field label="Marca" value={asset.vehicle.brand} />
                  <Field label="Modelo" value={asset.vehicle.model} />
                  <Field label="Ano" value={asset.vehicle.year} />
                  <Field
                    label="Combustível"
                    value={asset.vehicle.fuelType}
                  />
                  <Field
                    label="Odômetro (km)"
                    value={asset.vehicle.odometer}
                  />
                </>
              )}

              {asset.machine && (
                <>
                  <Field
                    label="Fabricante"
                    value={asset.machine.manufacturer}
                  />
                  <Field
                    label="Número de série"
                    value={asset.machine.serialNumber}
                  />
                  <Field label="Horímetro" value={asset.machine.hourMeter} />
                </>
              )}

              {asset.dumpster && (
                <>
                  <Field
                    label="Capacidade (m³)"
                    value={asset.dumpster.capacityM3}
                  />
                  <Field
                    label="Tamanho"
                    value={asset.dumpster.sizeLabel}
                  />
                </>
              )}
            </div>
          )}

          {activeTab === "attachments" && <AssetAttachmentsTab assetId={id} />}

          {activeTab === "history" && <AssetHistoryTab assetId={id} />}

          {activeTab === "maintenance" && (
            <AssetMaintenanceTab asset={asset} />
          )}

          {activeTab === "fuel" && <AssetFuelingTab asset={asset} />}

          {activeTab === "expenses" && <AssetExpensesTab assetId={id} />}

          {activeTab === "costs" && <AssetCostsTab assetId={id} />}
        </div>
      </div>
    </div>
  );
}
