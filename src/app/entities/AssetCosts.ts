import type { AssetCategory } from "./AssetCategory";
import type { AssetKind } from "./Asset";
import type { MaintenanceType } from "./Maintenance";

export type ExpenseCategoryValue =
  | "LICENSING"
  | "INSURANCE"
  | "FINE"
  | "TIRES"
  | "TAX"
  | "DEPRECIATION"
  | "OTHER";

export interface Fueling {
  id: string;
  filledAt: string;
  liters: number;
  pricePerLiter: number;
  /** `liters × pricePerLiter`, calculado no servidor. */
  totalCost: number;
  meterReading: number;
  fullTank: boolean;
  fuelType?: string | null;
  supplier?: string | null;
  driverId?: string | null;
  note?: string | null;
  distanceSincePrevious: number | null;
  /** Só entre dois abastecimentos de tanque cheio; senão `null`. */
  kmPerLiter: number | null;
  hoursPerLiter: number | null;
  createdAt: string;
}

export interface AssetExpense {
  id: string;
  category: ExpenseCategoryValue;
  amount: number;
  incurredAt: string;
  description?: string | null;
  dueDate?: string | null;
  supplier?: string | null;
  documentNumber?: string | null;
  createdAt: string;
}

export interface AssetCostsSummary {
  total: number;
  maintenance: number;
  fuel: number;
  expenses: number;
  maintenanceCount: number;
  downtimeHours: number;
  /** Sem base de cálculo vem `null` — exiba "—", nunca zero. */
  availabilityRate: number | null;
  costPerDistance: number | null;
}

export interface AssetCosts {
  asset: { id: string; code: string; name: string; kind: AssetKind };
  period: { startDate: string; endDate: string };
  summary: AssetCostsSummary;
  byMaintenanceType: {
    type: MaintenanceType;
    cost: number;
    count: number;
  }[];
  byExpenseCategory: {
    category: ExpenseCategoryValue;
    amount: number;
    count: number;
  }[];
  fuel: {
    liters: number;
    cost: number;
    entries: number;
    avgPricePerLiter: number | null;
    avgConsumption: number | null;
    consumptionUnit: string | null;
  };
  meters: {
    kind: string;
    current: number | null;
    traveledInPeriod: number | null;
  };
  timeSeries: {
    date: string;
    maintenance: number;
    fuel: number;
    expenses: number;
    total: number;
  }[];
}

export interface AssetCostsRankingItem {
  asset: {
    id: string;
    code: string;
    name: string;
    kind: AssetKind;
    category?: AssetCategory | null;
  };
  total: number;
  maintenance: number;
  fuel: number;
  expenses: number;
  maintenanceCount: number;
  correctiveCount: number;
  /** Quase tudo corretivo = o ativo está falhando, não só envelhecendo. */
  correctiveRatio: number | null;
  downtimeHours: number;
}

export interface AssetCostsRanking {
  period: { startDate: string; endDate: string };
  data: AssetCostsRankingItem[];
}
