import { Navigate, Route, Routes } from 'react-router-dom';
import MainLayout from '../layouts/main-layout';
import LoginPage from '../modules/auth/login-page';
import ConfigPage from '../modules/config/config-page';
import StaffPage from '../modules/staff/staff-page';
import ClientsPage from '../modules/clients/clients-page';
import WarehousePage from '../modules/warehouse/warehouse-page';
import ProjectsPage from '../modules/projects/projects-page';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<MainLayout />}>
        <Route index element={<Navigate to="/projects" replace />} />
        <Route path="/config" element={<ConfigPage />} />
        <Route path="/staff" element={<StaffPage />} />
        <Route path="/clients" element={<ClientsPage />} />
        <Route path="/warehouse" element={<WarehousePage />} />
        <Route path="/projects" element={<ProjectsPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
