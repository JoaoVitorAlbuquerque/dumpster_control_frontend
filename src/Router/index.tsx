import { BrowserRouter, Route, Routes } from "react-router-dom";

import { ROLES } from "../app/config/roles";
import { AuthLayout } from "../view/layouts/AuthLayout";
import { WrappedScreen } from "../view/layouts/WrappedScreen";
import { Login } from "../view/pages/Login/indes";
import { AuthGuard } from "./AuthGuard";
// import { Request } from "../view/pages/Request";
import { NotFoundPage } from "../view/components/NotFoundPage";
import { AbuseMonitoringPage } from "../view/pages/AbuseMonitoringPage";
import { AcceptInvitePage } from "../view/pages/AcceptInvite";
import { AdminRequest } from "../view/pages/AdminRequest";
import { AssetCategoriesPage } from "../view/pages/AssetCategories";
import { AssetCostsRankingPage } from "../view/pages/AssetCostsRanking";
import { AssetDetailPage } from "../view/pages/AssetDetail";
import { AssetFormPage } from "../view/pages/AssetForm";
import { AssetsPage } from "../view/pages/Assets";
import { Dashboard } from "../view/pages/Dashboard";
import { ForgotPassword } from "../view/pages/ForgotPassword/indes";
import { MaintenancePlansPage } from "../view/pages/MaintenancePlans";
import { MaintenancesPage } from "../view/pages/Maintenances";
import { OrderPage } from "../view/pages/Order";
import { PortalCatalog } from "../view/pages/PortalCatalog";
import { PortalProtocol } from "../view/pages/PortalProtocol";
import { PortalServiceOrderForm } from "../view/pages/PortalServiceOrderForm";
import { PortalTrack } from "../view/pages/PortalTrack";
import { ProfilePage } from "../view/pages/ProfilePage";
import { ProtocolConsultPage } from "../view/pages/ProtocolConsultPage";
import { ReportJobsPage } from "../view/pages/ReportJobs";
import { RequestsMap } from "../view/pages/RequestsMap";
import { RequestSuccess } from "../view/pages/RequestSuccess";
import { ResetPassword } from "../view/pages/ResetPassword/indes";
import { ServiceOrderDetailPage } from "../view/pages/ServiceOrderDetail";
import { ServiceOrderFormPage } from "../view/pages/ServiceOrderForm";
import { ServiceOrdersPage } from "../view/pages/ServiceOrders";
import { ServiceOrdersBoardPage } from "../view/pages/ServiceOrdersBoard";
import { ServiceOrdersListPage } from "../view/pages/ServiceOrdersList";
import { ServiceOrdersMapPage } from "../view/pages/ServiceOrdersMap";
import { ServiceOrdersWorkspacePage } from "../view/pages/ServiceOrdersWorkspace";
import { ServicesPage } from "../view/pages/Services";
import { TenantDetailPage } from "../view/pages/TenantDetail";
import { TenantsPage } from "../view/pages/Tenants";
import { UsersPage } from "../view/pages/Users";
import { WorkflowDetailPage } from "../view/pages/WorkflowDetail";
import { WorkflowFormPage } from "../view/pages/WorkflowForm";
import { WorkflowsPage } from "../view/pages/Workflows";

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
            {/* <Route path="/" element={<Request />} /> */}
            <Route path="/" element={<PortalCatalog />} />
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
            <Route
              path="service-orders/map"
              element={<ServiceOrdersMapPage />}
            />
            <Route
              path="service-orders/new"
              element={<ServiceOrderFormPage />}
            />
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
