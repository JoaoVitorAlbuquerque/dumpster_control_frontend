import type { Activity } from "../config/activityOptions";
import type { ServiceOrderPriority } from "./ServiceOrder";
import type { WorkflowStateCategory } from "./Workflow";

export type AnalyticsBucket = "day" | "week" | "month";

/** `CITIZEN` = aberta no portal (sem conta); `STAFF` = aberta internamente. */
export type ServiceOrderOrigin = "CITIZEN" | "STAFF";

export interface ServiceOrderAnalyticsFilters {
  startDate: string | null;
  endDate: string | null;
  bucket: AnalyticsBucket;
  serviceId: string | null;
  assetCategoryId: string | null;
  assignedToId: string | null;
  assetId: string | null;
  activity: Activity | null;
  priority: ServiceOrderPriority | null;
  stateCategory: WorkflowStateCategory | null;
  origin: ServiceOrderOrigin | null;
}

export interface ServiceOrderAnalyticsSummary {
  total: number;
  open: number;
  inProgress: number;
  done: number;
  cancelled: number;
  /** Já vem em % com 1 casa. `null` quando `total` é 0 — exiba "—", não "0%". */
  completionRate: number | null;
  cancellationRate: number | null;
  unassigned: number;
  withoutAsset: number;
}

export interface ServiceOrderAnalyticsStatus {
  stateId: string;
  state: string | null;
  category: WorkflowStateCategory | null;
  order: number;
  count: number;
}

export interface ServiceOrderAnalyticsService {
  serviceId: string;
  service: string | null;
  count: number;
}

export interface ServiceOrderAnalyticsAssetCategory {
  /** `null` agrupa os serviços sem categoria de ativo. */
  assetCategoryId: string | null;
  assetCategory: string | null;
  count: number;
}

export interface ServiceOrderAnalyticsPriority {
  priority: ServiceOrderPriority;
  count: number;
}

export interface ServiceOrderAnalyticsActivity {
  /** `null` = OS de serviços que não são de caçamba. */
  activity: Activity | null;
  count: number;
}

export interface ServiceOrderAnalyticsAssignee {
  /** `null` = OS não atribuídas. */
  assignedToId: string | null;
  name: string | null;
  count: number;
}

/** `created` e `completed` respondem perguntas diferentes: entrada × vazão. */
export interface ServiceOrderAnalyticsTimePoint {
  date: string;
  created: number;
  completed: number;
}

export interface ServiceOrderAnalyticsSla {
  avgToCompleteHours: number | null;
  medianToCompleteHours: number | null;
  p90ToCompleteHours: number | null;
  /** Da abertura até a primeira transição de status. */
  avgFirstResponseHours: number | null;
}

export interface ServiceOrderAnalyticsSatisfaction {
  average: number | null;
  count: number;
  /** Fatia das OS concluídas que voltaram com nota. */
  responseRate: number | null;
  distribution: { rating: number | null; count: number }[];
}

/** Backlog ainda aberto (categorias `OPEN` + `IN_PROGRESS`) no recorte. */
export interface ServiceOrderAnalyticsAging {
  openTotal: number;
  upTo3Days: number;
  from3To7Days: number;
  from7To30Days: number;
  over30Days: number;
  oldestOpenDays: number | null;
}

export interface ServiceOrderAnalyticsGeo {
  geocoded: number;
  pending: number;
  failed: number;
  withoutAddress: number;
  insideCity: number;
  outsideCity: number;
}

export interface ServiceOrderAnalytics {
  filters: ServiceOrderAnalyticsFilters;
  summary: ServiceOrderAnalyticsSummary;
  byStatus: ServiceOrderAnalyticsStatus[];
  byService: ServiceOrderAnalyticsService[];
  byAssetCategory: ServiceOrderAnalyticsAssetCategory[];
  byPriority: ServiceOrderAnalyticsPriority[];
  byActivity: ServiceOrderAnalyticsActivity[];
  byAssignee: ServiceOrderAnalyticsAssignee[];
  timeSeries: ServiceOrderAnalyticsTimePoint[];
  sla: ServiceOrderAnalyticsSla;
  satisfaction: ServiceOrderAnalyticsSatisfaction;
  aging: ServiceOrderAnalyticsAging;
  geo: ServiceOrderAnalyticsGeo;
}
