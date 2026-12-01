import {
  Building2,
  CalendarClock,
  ClipboardList,
  DollarSign,
  FileSpreadsheet,
  Hammer,
  Landmark,
  Package,
  Tags,
  Users,
  Workflow as WorkflowIcon,
  Wrench,
} from "lucide-react";
import type { ComponentType } from "react";
import { HomeIcon } from "../../view/components/icons/HomeIcon";
import { MapPinned } from "../../view/components/icons/MapPinned";
import { SearchIcon } from "../../view/components/icons/SearchIcon";
// import { SheetIcon } from "../../view/components/icons/SheetIcon";
// import { SquarePlusIcon } from "../../view/components/icons/SquarePlusIcon";
import { TriangleAlertIcon } from "../../view/components/icons/TriangleAlertIcon";
import { ROLES, type Role } from "./roles";

export interface NavItem {
  label: string;
  to: string;
  icon: ComponentType<{ className?: string }>;
  /** Papéis que podem ver o item. Vazio = qualquer papel autenticado. */
  roles: Role[];
}

export const authenticatedNavItems: NavItem[] = [
  { label: "Home", to: "/", icon: HomeIcon, roles: [] },
  // {
  //   label: "Solicitar Caçamba",
  //   to: "/orders",
  //   icon: SquarePlusIcon,
  //   roles: [ROLES.ADMIN, ROLES.OPERATOR],
  // },
  // {
  //   label: "Pedidos",
  //   to: "/reports",
  //   icon: SheetIcon,
  //   roles: [ROLES.ADMIN, ROLES.OPERATOR],
  // },
  {
    label: "Alertas",
    to: "/abuse-monitoring",
    icon: TriangleAlertIcon,
    roles: [ROLES.ADMIN, ROLES.OPERATOR],
  },
  {
    label: "Consultar Protocolo",
    to: "/admin/consult-protocol",
    icon: SearchIcon,
    roles: [ROLES.ADMIN, ROLES.OPERATOR],
  },
  // {
  //   label: "Mapa",
  //   to: "/map",
  //   icon: MapPinned,
  //   roles: [ROLES.ADMIN, ROLES.OPERATOR],
  // },
  {
    label: "Ativos",
    to: "/assets",
    icon: Package,
    roles: [ROLES.ADMIN, ROLES.OPERATOR],
  },
  {
    label: "Categorias",
    to: "/asset-categories",
    icon: Tags,
    roles: [ROLES.ADMIN],
  },
  {
    label: "Manutenções",
    to: "/maintenances",
    icon: Hammer,
    roles: [ROLES.ADMIN, ROLES.OPERATOR],
  },
  {
    label: "Preventivas",
    to: "/maintenance-plans",
    icon: CalendarClock,
    roles: [ROLES.ADMIN, ROLES.OPERATOR],
  },
  {
    label: "Custo por ativo",
    to: "/assets/costs",
    icon: DollarSign,
    roles: [ROLES.ADMIN, ROLES.OPERATOR],
  },
  {
    label: "Relatórios",
    to: "/report-jobs",
    icon: FileSpreadsheet,
    roles: [ROLES.ADMIN, ROLES.OPERATOR],
  },
  {
    label: "Serviços",
    to: "/services",
    icon: Wrench,
    roles: [ROLES.ADMIN],
  },
  {
    label: "Workflows",
    to: "/workflows",
    icon: WorkflowIcon,
    roles: [ROLES.ADMIN],
  },
  {
    label: "Ordens de Serviço",
    to: "/service-orders",
    icon: ClipboardList,
    roles: [ROLES.ADMIN, ROLES.OPERATOR],
  },
  {
    label: "Mapa de OS",
    to: "/service-orders/map",
    icon: MapPinned,
    roles: [ROLES.ADMIN, ROLES.OPERATOR],
  },
  {
    label: "Usuários",
    to: "/users",
    icon: Users,
    roles: [ROLES.ADMIN],
  },
  {
    label: "Prefeituras",
    to: "/tenants",
    icon: Landmark,
    roles: [ROLES.SUPER_ADMIN],
  },
];

export const publicNavItems: NavItem[] = [
  // { label: "Solicitar Caçamba", to: "/", icon: SquarePlusIcon, roles: [] },
  {
    label: "Portal de Serviços",
    to: "/portal",
    icon: Building2,
    roles: [],
  },
  // {
  //   label: "Consultar Protocolo",
  //   to: "/consult-protocol",
  //   icon: SearchIcon,
  //   roles: [],
  // },
];

/**
 * Qual item do menu representa a rota atual. As rotas se aninham (`/assets` e
 * `/assets/costs`, `/service-orders` e `/service-orders/map`), então vence o
 * `to` mais específico entre os que casam. `/` só casa exato, senão marcaria
 * o Home em qualquer tela.
 */
export function getActiveNavPath(items: NavItem[], pathname: string) {
  return items
    .filter(
      (item) =>
        pathname === item.to ||
        (item.to !== "/" && pathname.startsWith(`${item.to}/`)),
    )
    .reduce<
      string | null
    >((best, item) => (best && best.length >= item.to.length ? best : item.to), null);
}

export function getVisibleNavItems(items: NavItem[], role: Role | undefined) {
  // Espelha o RolesGuard da API: SUPER_ADMIN enxerga tudo.
  if (role === ROLES.SUPER_ADMIN) return items;

  return items.filter(
    (item) => item.roles.length === 0 || (role && item.roles.includes(role)),
  );
}
