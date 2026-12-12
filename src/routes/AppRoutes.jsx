import { Navigate, Route, Routes } from 'react-router-dom';
import DashboardLayout from '../layouts/DashboardLayout.jsx';
import DashboardPage from '../pages/DashboardPage.jsx';
import LoginPage from '../pages/LoginPage.jsx';
import EmployeesPage from '../pages/EmployeesPage.jsx';
import DepartmentsPage from '../pages/DepartmentsPage.jsx';
import PharmaciesPage from '../pages/PharmaciesPage.jsx';
import SuppliersPage from '../pages/SuppliersPage.jsx';
import WarehousesPage from '../pages/WarehousesPage.jsx';
import InventoryPage from '../pages/InventoryPage.jsx';
import PurchasesPage from '../pages/PurchasesPage.jsx';
import SalesPage from '../pages/SalesPage.jsx';
import DeliveriesPage from '../pages/DeliveriesPage.jsx';
import FinancePage from '../pages/FinancePage.jsx';
import ReportsPage from '../pages/ReportsPage.jsx';
import SettingsPage from '../pages/SettingsPage.jsx';
import ProtectedRoute from './ProtectedRoute.jsx';

export default function AppRoutes() {
  return <Routes>
    <Route path="/login" element={<LoginPage />} />
    <Route element={<ProtectedRoute />}><Route element={<DashboardLayout />}>
      <Route index element={<Navigate to="/dashboard" replace />} />
      <Route path="dashboard" element={<DashboardPage />} />
      <Route path="employees" element={<EmployeesPage />} /><Route path="departments" element={<DepartmentsPage />} />
      <Route path="pharmacies" element={<PharmaciesPage />} /><Route path="suppliers" element={<SuppliersPage />} />
      <Route path="warehouses" element={<WarehousesPage />} /><Route path="inventory" element={<InventoryPage />} />
      <Route path="purchases" element={<PurchasesPage />} /><Route path="sales" element={<SalesPage />} />
      <Route path="deliveries" element={<DeliveriesPage />} /><Route path="finance" element={<FinancePage />} />
      <Route path="reports" element={<ReportsPage />} /><Route path="settings" element={<SettingsPage />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Route></Route>
  </Routes>;
}
