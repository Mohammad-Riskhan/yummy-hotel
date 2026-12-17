import { Navigate, Outlet } from 'react-router'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { PATHS } from './paths'

/** Use inside ProtectedRoute. */
export function RoleRoute({ roles }) {
  const { user } = useAuth()
  return roles.includes(user.role) ? <Outlet /> : <Navigate to={PATHS.HOME} replace />
}
