import { lazy } from 'react'
import { Navigate, Route, Routes } from 'react-router'
import { ErrorState } from '@/components/common/ErrorState'
import { LoadingState } from '@/components/common/LoadingState'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { AppLayout } from '@/layouts/AppLayout'
import { AuthLayout } from '@/layouts/AuthLayout'
import { ROLES } from '@/lib/constants'
import ChangePasswordPage from '@/pages/ChangePasswordPage'
import LoginPage from '@/pages/LoginPage'
import LowStockPage from '@/pages/LowStockPage'
import NewOrderPage from '@/pages/NewOrderPage'
import NotFoundPage from '@/pages/NotFoundPage'
import OrderDetailPage from '@/pages/OrderDetailPage'
import OrdersPage from '@/pages/OrdersPage'
import PosPage from '@/pages/PosPage'
import TablesPage from '@/pages/TablesPage'
import { PATHS } from './paths'
import { ProtectedRoute } from './ProtectedRoute'
import { RoleRoute } from './RoleRoute'

// Admin pages load only when opened.
const DashboardPage = lazy(() => import('@/pages/DashboardPage'))
const MenuItemPage = lazy(() => import('@/pages/MenuItemPage'))
const MenuPage = lazy(() => import('@/pages/MenuPage'))
const PurchaseFormPage = lazy(() => import('@/pages/PurchaseFormPage'))
const PurchasesPage = lazy(() => import('@/pages/PurchasesPage'))
const ReportPage = lazy(() => import('@/pages/ReportPage'))
const SettingsPage = lazy(() => import('@/pages/SettingsPage'))
const StockMovementsPage = lazy(() => import('@/pages/StockMovementsPage'))
const StockPage = lazy(() => import('@/pages/StockPage'))
const SuppliersPage = lazy(() => import('@/pages/SuppliersPage'))
const TableSetupPage = lazy(() => import('@/pages/TableSetupPage'))
const UsersPage = lazy(() => import('@/pages/UsersPage'))

export function AppRoutes() {
  const { user, status, retry } = useAuth()

  if (status === 'loading') {
    return <LoadingState label="Starting Yummy POS" />
  }
  if (status === 'offline') {
    return (
      <ErrorState
        message="Cannot connect to the server. Check that it is running and try again."
        onRetry={retry}
      />
    )
  }

  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path={PATHS.LOGIN} element={<LoginPage />} />
        <Route element={<ProtectedRoute />}>
          <Route path={PATHS.CHANGE_PASSWORD} element={<ChangePasswordPage />} />
        </Route>
      </Route>
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route
            path={PATHS.HOME}
            element={<Navigate to={user?.role === ROLES.CASHIER ? PATHS.POS : PATHS.DASHBOARD} replace />}
          />
          <Route path={PATHS.POS} element={<NewOrderPage />} />
          <Route path={PATHS.posOrder(':id')} element={<PosPage />} />
          <Route path={PATHS.TABLES} element={<TablesPage />} />
          <Route path={PATHS.ORDERS} element={<OrdersPage />} />
          <Route path={PATHS.order(':id')} element={<OrderDetailPage />} />
          <Route path={PATHS.LOW_STOCK} element={<LowStockPage />} />
          <Route element={<RoleRoute roles={[ROLES.ADMIN, ROLES.MANAGER]} />}>
            <Route path={PATHS.DASHBOARD} element={<DashboardPage />} />
            <Route path={PATHS.REPORTS} element={<Navigate to={PATHS.report('sales')} replace />} />
            <Route path={PATHS.report(':name')} element={<ReportPage />} />
            <Route path={PATHS.TABLE_SETUP} element={<TableSetupPage />} />
            <Route path={PATHS.MENU} element={<MenuPage />} />
            <Route path={PATHS.menuItem(':id')} element={<MenuItemPage />} />
            <Route path={PATHS.STOCK} element={<StockPage />} />
            <Route path={PATHS.STOCK_MOVEMENTS} element={<StockMovementsPage />} />
            <Route path={PATHS.PURCHASES} element={<PurchasesPage />} />
            <Route path={PATHS.NEW_PURCHASE} element={<PurchaseFormPage />} />
            <Route path={PATHS.SUPPLIERS} element={<SuppliersPage />} />
          </Route>
          <Route element={<RoleRoute roles={[ROLES.ADMIN]} />}>
            <Route path={PATHS.USERS} element={<UsersPage />} />
            <Route path={PATHS.SETTINGS} element={<SettingsPage />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Route>
    </Routes>
  )
}
