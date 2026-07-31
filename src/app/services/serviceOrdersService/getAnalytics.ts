import type { Activity } from "../../config/activityOptions";
import type {
  AnalyticsBucket,
  ServiceOrderAnalytics,
  ServiceOrderOrigin,
} from "../../entities/ServiceOrderAnalytics";
import type { ServiceOrderPriority } from "../../entities/ServiceOrder";
import type { WorkflowStateCategory } from "../../entities/Workflow";
import { httpClient } from "../httpClient";

export interface ServiceOrderAnalyticsParams {
  startDate?: string;
  /** Exclusivo: `createdAt < endDate`. */
  endDate?: string;
  bucket?: AnalyticsBucket;
  serviceId?: string;
  assetCategoryId?: string;
  assignedToId?: string;
  assetId?: string;
  activity?: Activity;
  priority?: ServiceOrderPriority;
  /** Filtre pela categoria — o nome do estado é configurável por tenant. */
  stateCategory?: WorkflowStateCategory;
  origin?: ServiceOrderOrigin;
}

export async function getAnalytics(params: ServiceOrderAnalyticsParams) {
  const cleaned: Record<string, unknown> = { ...params };

  Object.keys(cleaned).forEach((key) => {
    if (cleaned[key] === undefined || cleaned[key] === "") delete cleaned[key];
  });

  const { data } = await httpClient.get<ServiceOrderAnalytics>(
    "/service-orders/analytics",
    { params: cleaned },
  );

  return data;
}
