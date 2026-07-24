import z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { assetsService } from "../../../app/services/assetsService";
import { getApiErrorMessage } from "../../../app/utils/getApiErrorMessage";
import type { Asset, AssetKind } from "../../../app/entities/Asset";

const schema = z.object({
  kind: z.enum(["DUMPSTER", "VEHICLE", "MACHINE", "EQUIPMENT"]),
  code: z.string().nonempty("Código é obrigatório"),
  name: z.string().nonempty("Nome é obrigatório"),
  categoryId: z.string().optional(),
  status: z
    .enum(["AVAILABLE", "IN_USE", "MAINTENANCE", "INACTIVE"])
    .optional(),
  latitude: z.string().optional(),
  longitude: z.string().optional(),
  responsibleId: z.string().optional(),
  description: z.string().optional(),
  vehiclePlate: z.string().optional(),
  vehicleBrand: z.string().optional(),
  vehicleModel: z.string().optional(),
  vehicleYear: z.string().optional(),
  vehicleFuelType: z.string().optional(),
  vehicleOdometer: z.string().optional(),
  machineManufacturer: z.string().optional(),
  machineSerialNumber: z.string().optional(),
  machineHourMeter: z.string().optional(),
  dumpsterCapacityM3: z.string().optional(),
  dumpsterSizeLabel: z.string().optional(),
});

export type AssetFormData = z.infer<typeof schema>;

const BASE_FIELDS = [
  "code",
  "name",
  "categoryId",
  "status",
  "responsibleId",
  "description",
] as const;

const BASE_NUMBER_FIELDS = ["latitude", "longitude"] as const;

const KIND_PREFIX: Record<AssetKind, string | null> = {
  VEHICLE: "vehicle",
  MACHINE: "machine",
  DUMPSTER: "dumpster",
  EQUIPMENT: null,
};

function toNumber(value: string | undefined) {
  if (!value) return undefined;
  const parsed = Number(value);
  return Number.isNaN(parsed) ? undefined : parsed;
}

function toStringOrUndefined(value: number | undefined) {
  return value === undefined ? undefined : String(value);
}

function assetToFormDefaults(asset: Asset | undefined): Partial<AssetFormData> {
  if (!asset) return { kind: "DUMPSTER" };

  return {
    kind: asset.kind,
    code: asset.code,
    name: asset.name,
    categoryId: asset.categoryId,
    status: asset.status,
    latitude: toStringOrUndefined(asset.latitude),
    longitude: toStringOrUndefined(asset.longitude),
    responsibleId: asset.responsibleId,
    description: asset.description,
    vehiclePlate: asset.vehicle?.plate,
    vehicleBrand: asset.vehicle?.brand,
    vehicleModel: asset.vehicle?.model,
    vehicleYear: toStringOrUndefined(asset.vehicle?.year),
    vehicleFuelType: asset.vehicle?.fuelType,
    vehicleOdometer: toStringOrUndefined(asset.vehicle?.odometer),
    machineManufacturer: asset.machine?.manufacturer,
    machineSerialNumber: asset.machine?.serialNumber,
    machineHourMeter: toStringOrUndefined(asset.machine?.hourMeter),
    dumpsterCapacityM3: toStringOrUndefined(asset.dumpster?.capacityM3),
    dumpsterSizeLabel: asset.dumpster?.sizeLabel,
  };
}

function buildKindBlock(kind: AssetKind, data: AssetFormData) {
  if (kind === "VEHICLE") {
    return {
      vehicle: {
        plate: data.vehiclePlate,
        brand: data.vehicleBrand,
        model: data.vehicleModel,
        year: toNumber(data.vehicleYear),
        fuelType: data.vehicleFuelType,
        odometer: toNumber(data.vehicleOdometer),
      },
    };
  }

  if (kind === "MACHINE") {
    return {
      machine: {
        manufacturer: data.machineManufacturer,
        serialNumber: data.machineSerialNumber,
        hourMeter: toNumber(data.machineHourMeter),
      },
    };
  }

  if (kind === "DUMPSTER") {
    return {
      dumpster: {
        capacityM3: toNumber(data.dumpsterCapacityM3),
        sizeLabel: data.dumpsterSizeLabel,
      },
    };
  }

  return {};
}

export function useAssetFormController(
  id: string | undefined,
  isEditing: boolean,
  asset: Asset | undefined,
) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit: hookFormSubmit,
    watch,
    control,
    formState: { errors, dirtyFields },
  } = useForm<AssetFormData>({
    resolver: zodResolver(schema),
    defaultValues: assetToFormDefaults(asset),
  });

  const kind = watch("kind");

  const { isPending: isLoading, mutateAsync } = useMutation({
    mutationFn: async (data: AssetFormData) => {
      if (isEditing) {
        const kindPrefix = KIND_PREFIX[data.kind];
        const isKindDirty = kindPrefix
          ? Object.keys(dirtyFields).some((key) => key.startsWith(kindPrefix))
          : false;

        const patch: Record<string, unknown> = {};

        BASE_FIELDS.forEach((field) => {
          if (dirtyFields[field]) patch[field] = data[field];
        });

        BASE_NUMBER_FIELDS.forEach((field) => {
          if (dirtyFields[field]) patch[field] = toNumber(data[field]);
        });

        if (isKindDirty) Object.assign(patch, buildKindBlock(data.kind, data));

        return assetsService.update({ id: id!, ...patch });
      }

      return assetsService.create({
        kind: data.kind,
        code: data.code,
        name: data.name,
        categoryId: data.categoryId,
        status: data.status,
        latitude: toNumber(data.latitude),
        longitude: toNumber(data.longitude),
        responsibleId: data.responsibleId,
        description: data.description,
        ...buildKindBlock(data.kind, data),
      });
    },
  });

  const handleSubmit = hookFormSubmit(async (data) => {
    try {
      const result = await mutateAsync(data);

      queryClient.invalidateQueries({ queryKey: ["assets"] });
      toast.success(
        isEditing ? "Ativo atualizado com sucesso!" : "Ativo criado com sucesso!",
      );
      navigate(isEditing ? `/assets/${id}` : `/assets/${result.id}`);
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Erro ao salvar o ativo."));
    }
  });

  return {
    register,
    control,
    errors,
    handleSubmit,
    isLoading,
    kind,
  };
}
