import { Navigate, Route, Routes } from 'react-router-dom';
import MainLayout from '../layouts/main-layout';
import AuthLayout from '../layouts/auth-layout';
import LoginPage from '../modules/auth/login-page';
import RegisterPage from '../modules/auth/register-page';
import ProtectedRoute from '../modules/auth/components/protected-route';
import DashboardPage from '../modules/dashboard/dashboard-page';
import TenantsPage from '../modules/tenants/tenants-page';
import ConfigPage from '../modules/config/config-page';
import StaffPage from '../modules/staff/staff-page';
import ClientsPage from '../modules/clients/clients-page';
import WarehousePage from '../modules/warehouse/warehouse-page';
import ProjectsPage from '../modules/projects/projects-page';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      <Route
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/clients" element={<ClientsPage />} />
        <Route path="/warehouse" element={<WarehousePage />} />
        <Route path="/config" element={<ConfigPage />} />
        <Route
          path="/staff"
          element={
            <ProtectedRoute requireBusiness>
              <StaffPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/tenants"
          element={
            <ProtectedRoute allowedRoles={['SUPER_ADMIN']}>
              <TenantsPage />
            </ProtectedRoute>
          }
        />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
