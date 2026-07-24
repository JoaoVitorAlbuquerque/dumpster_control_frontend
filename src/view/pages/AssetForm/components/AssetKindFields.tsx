import type { UseFormRegister } from "react-hook-form";
import { Input } from "../../../components/Input";
import type { AssetKind } from "../../../../app/entities/Asset";
import type { AssetFormData } from "../useAssetFormController";

interface AssetKindFieldsProps {
  kind: AssetKind | undefined;
  register: UseFormRegister<AssetFormData>;
}

export function AssetKindFields({ kind, register }: AssetKindFieldsProps) {
  if (kind === "VEHICLE") {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <Input placeholder="Placa" {...register("vehiclePlate")} />
        <Input placeholder="Marca" {...register("vehicleBrand")} />
        <Input placeholder="Modelo" {...register("vehicleModel")} />
        <Input
          type="number"
          placeholder="Ano"
          {...register("vehicleYear")}
        />
        <Input
          placeholder="Combustível"
          {...register("vehicleFuelType")}
        />
        <Input
          type="number"
          placeholder="Odômetro (km)"
          {...register("vehicleOdometer")}
        />
      </div>
    );
  }

  if (kind === "MACHINE") {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <Input
          placeholder="Fabricante"
          {...register("machineManufacturer")}
        />
        <Input
          placeholder="Número de série"
          {...register("machineSerialNumber")}
        />
        <Input
          type="number"
          placeholder="Horímetro"
          {...register("machineHourMeter")}
        />
      </div>
    );
  }

  if (kind === "DUMPSTER") {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <Input
          type="number"
          placeholder="Capacidade (m³)"
          {...register("dumpsterCapacityM3")}
        />
        <Input
          placeholder="Tamanho (ex: 5m³)"
          {...register("dumpsterSizeLabel")}
        />
      </div>
    );
  }

  return null;
}
