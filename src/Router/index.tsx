import { Routes, Route, BrowserRouter } from "react-router-dom";

import { AuthGuard } from "./AuthGuard";
import { ROLES } from "../app/config/roles";
import { Login } from "../view/pages/Login/indes";
import { AuthLayout } from "../view/layouts/AuthLayout";
import { WrappedScreen } from "../view/layouts/WrappedScreen";
import { Request } from "../view/pages/Request";
import { ForgotPassword } from "../view/pages/ForgotPassword/indes";
import { ResetPassword } from "../view/pages/ResetPassword/indes";
import { OrderPage } from "../view/pages/Order";
import { AdminRequest } from "../view/pages/AdminRequest";
import { RequestsMap } from "../view/pages/RequestsMap";
import { Dashboard } from "../view/pages/Dashboard";
import { ProtocolConsultPage } from "../view/pages/ProtocolConsultPage";
import { NotFoundPage } from "../view/components/NotFoundPage";
import { ProfilePage } from "../view/pages/ProfilePage";
import { RequestSuccess } from "../view/pages/RequestSuccess";
import { AbuseMonitoringPage } from "../view/pages/AbuseMonitoringPage";
import { AssetsPage } from "../view/pages/Assets";
import { AssetFormPage } from "../view/pages/AssetForm";
import { AssetDetailPage } from "../view/pages/AssetDetail";
import { AssetCategoriesPage } from "../view/pages/AssetCategories";
import { ReportJobsPage } from "../view/pages/ReportJobs";
import { ServicesPage } from "../view/pages/Services";
import { WorkflowsPage } from "../view/pages/Workflows";
import { WorkflowFormPage } from "../view/pages/WorkflowForm";
import { WorkflowDetailPage } from "../view/pages/WorkflowDetail";
import { ServiceOrdersPage } from "../view/pages/ServiceOrders";
import { ServiceOrderFormPage } from "../view/pages/ServiceOrderForm";
import { ServiceOrderDetailPage } from "../view/pages/ServiceOrderDetail";
import { ServiceOrdersWorkspacePage } from "../view/pages/ServiceOrdersWorkspace";
import { ServiceOrdersBoardPage } from "../view/pages/ServiceOrdersBoard";
import { ServiceOrdersListPage } from "../view/pages/ServiceOrdersList";
import { ServiceOrdersMapPage } from "../view/pages/ServiceOrdersMap";
import { PortalCatalog } from "../view/pages/PortalCatalog";
import { PortalServiceOrderForm } from "../view/pages/PortalServiceOrderForm";
import { PortalTrack } from "../view/pages/PortalTrack";
import { PortalProtocol } from "../view/pages/PortalProtocol";
import { TenantsPage } from "../view/pages/Tenants";
import { TenantDetailPage } from "../view/pages/TenantDetail";
import { MaintenancesPage } from "../view/pages/Maintenances";
import { MaintenancePlansPage } from "../view/pages/MaintenancePlans";
import { AssetCostsRankingPage } from "../view/pages/AssetCostsRanking";
import { UsersPage } from "../view/pages/Users";
import { AcceptInvitePage } from "../view/pages/AcceptInvite";

export function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AuthGuard isPrivate={false} />}>
          <Route element={<AuthLayout />}>
            <Route path="login" element={<Login />} />
            <Route path="forgot-password" element={<ForgotPassword />} />
          </Route>

          <Route element={<WrappedScreen />}>
            <Route path="reset-password" element={<ResetPassword />} />
            <Route path="accept-invite" element={<AcceptInvitePage />} />
            <Route path="/" element={<Request />} />
            <Route path="/consult-protocol" element={<ProtocolConsultPage />} />
            <Route
              path="/request/success/:protocol/:activity"
              element={<RequestSuccess />}
            />
            <Route path="/portal" element={<PortalCatalog />} />
            <Route
              path="/portal/solicitar/:serviceId"
              element={<PortalServiceOrderForm />}
            />
            <Route path="/portal/acompanhar" element={<PortalTrack />} />
            <Route
              path="/portal/protocolo/:protocol"
              element={<PortalProtocol />}
            />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Route>

        <Route element={<AuthGuard isPrivate />}>
          <Route element={<WrappedScreen />}>
            <Route path="settings" element={<ProfilePage />} />
          </Route>
        </Route>

        <Route
          element={
            <AuthGuard isPrivate roles={[ROLES.ADMIN, ROLES.OPERATOR]} />
          }
        >
          <Route element={<WrappedScreen />}>
            <Route path="admin" element={<Dashboard />} />
            <Route path="orders" element={<AdminRequest />} />
            <Route path="reports" element={<OrderPage />} />
            <Route path="abuse-monitoring" element={<AbuseMonitoringPage />} />
            <Route
              path="admin/consult-protocol"
              element={<ProtocolConsultPage />}
            />
            <Route
              path="admin/request/success/:protocol/:activity"
              element={<RequestSuccess />}
            />
            <Route path="map" element={<RequestsMap />} />
            <Route path="assets" element={<AssetsPage />} />
            <Route path="assets/new" element={<AssetFormPage />} />
            <Route path="assets/:id" element={<AssetDetailPage />} />
            <Route path="assets/:id/edit" element={<AssetFormPage />} />
            <Route path="assets/costs" element={<AssetCostsRankingPage />} />
            <Route path="maintenances" element={<MaintenancesPage />} />
            <Route
              path="maintenance-plans"
              element={<MaintenancePlansPage />}
            />
            <Route path="report-jobs" element={<ReportJobsPage />} />
            <Route path="service-orders" element={<ServiceOrdersPage />} />
            <Route path="service-orders/map" element={<ServiceOrdersMapPage />} />
            <Route path="service-orders/new" element={<ServiceOrderFormPage />} />
            <Route
              path="service-orders/detail/:id"
              element={<ServiceOrderDetailPage />}
            />
            <Route
              path="service-orders/:serviceId"
              element={<ServiceOrdersWorkspacePage />}
            >
              <Route index element={<ServiceOrdersBoardPage />} />
              <Route path="list" element={<ServiceOrdersListPage />} />
            </Route>
          </Route>
        </Route>

        <Route element={<AuthGuard isPrivate roles={[ROLES.ADMIN]} />}>
          <Route element={<WrappedScreen />}>
            <Route path="users" element={<UsersPage />} />
          </Route>
        </Route>

        <Route element={<AuthGuard isPrivate roles={[ROLES.SUPER_ADMIN]} />}>
          <Route element={<WrappedScreen />}>
            <Route path="tenants" element={<TenantsPage />} />
            <Route path="tenants/:id" element={<TenantDetailPage />} />
          </Route>
        </Route>

        <Route element={<AuthGuard isPrivate roles={[ROLES.ADMIN]} />}>
          <Route element={<WrappedScreen />}>
            <Route path="asset-categories" element={<AssetCategoriesPage />} />
            <Route path="services" element={<ServicesPage />} />
            <Route path="workflows" element={<WorkflowsPage />} />
            <Route path="workflows/new" element={<WorkflowFormPage />} />
            <Route path="workflows/:id" element={<WorkflowDetailPage />} />
            <Route path="workflows/:id/edit" element={<WorkflowFormPage />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
