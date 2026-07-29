import type {
  ServiceOrderAsset,
  ServiceOrderPriority,
} from "./ServiceOrder";
import type { WorkflowStateCategory } from "./Workflow";

/**
 * OS geocodificada pronta para plotar. O backend só devolve registros com
 * `geocodeStatus: DONE` e coordenadas preenchidas — não é preciso filtrar nulos.
 */
export interface ServiceOrderMapPoint {
  id: string;
  protocol: string;
  /** `addressFormatted` quando existe, senão o endereço digitado. */
  title: string | null;
  address: string | null;
  addressFormatted: string | null;
  lat: number;
  lng: number;
  insideCity: boolean | null;
  service: { id: string; name: string };
  asset: ServiceOrderAsset | null;
  status: string | null;
  statusCategory: WorkflowStateCategory | null;
  priority: ServiceOrderPriority;
  assignedToId: string | null;
  scheduledFor: string | null;
  createdAt: string;
}
