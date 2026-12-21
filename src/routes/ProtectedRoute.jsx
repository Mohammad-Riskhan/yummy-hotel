import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { PATHS } from './paths'

export function ProtectedRoute() {
  const { user } = useAuth()
  const location = useLocation()

  if (!user) {
    return <Navigate to={PATHS.LOGIN} replace />
  }
  if (user.mustChangePassword && location.pathname !== PATHS.CHANGE_PASSWORD) {
    return <Navigate to={PATHS.CHANGE_PASSWORD} replace />
  }
  return <Outlet />
}
