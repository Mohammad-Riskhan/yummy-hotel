import { useCallback, useEffect, useMemo, useState } from 'react'
import { authApi } from '@/api/authApi'
import { refreshSession, setSessionHandlers } from '@/api/axiosClient'
import { setAccessToken } from '@/api/tokenStore'
import { queryClient } from '@/lib/queryClient'
import { AuthContext } from './AuthContext'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  // loading: checking for an existing login. offline: the server did not answer.
  const [status, setStatus] = useState('loading')

  const clearSession = useCallback(() => {
    setAccessToken(null)
    setUser(null)
    queryClient.clear()
  }, [])

  const restoreSession = useCallback(
    () =>
      refreshSession()
        .then((session) => {
          setUser(session.user)
          setStatus('ready')
        })
        .catch((error) => setStatus(error.status === 401 ? 'ready' : 'offline')),
    [],
  )

  useEffect(() => {
    setSessionHandlers({
      onExpired: clearSession,
      onPasswordChangeRequired: () =>
        setUser((current) => current && { ...current, mustChangePassword: true }),
    })
    restoreSession()
  }, [clearSession, restoreSession])

  const value = useMemo(
    () => ({
      user,
      status,
      retry: () => {
        setStatus('loading')
        return restoreSession()
      },
      login: async (credentials) => {
        const session = await authApi.login(credentials)
        queryClient.clear()
        setAccessToken(session.accessToken)
        setUser(session.user)
      },
      logout: async () => {
        await authApi.logout()
        clearSession()
      },
      changePassword: async (values) => {
        await authApi.changePassword(values)
        clearSession()
      },
    }),
    [user, status, restoreSession, clearSession],
  )

  return <AuthContext value={value}>{children}</AuthContext>
}
