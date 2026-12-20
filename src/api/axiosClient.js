import axios from 'axios'
import { getAccessToken, setAccessToken } from './tokenStore'

const config = {
  baseURL: import.meta.env.VITE_API_BASE_URL,
  withCredentials: true,
  timeout: 15000,
}

export const axiosClient = axios.create(config)

// Has no interceptors, so a failed refresh cannot start another refresh.
const refreshClient = axios.create(config)

const NO_REFRESH_PATHS = ['/auth/login', '/auth/refresh', '/auth/logout']

let sessionHandlers = { onExpired: () => {}, onPasswordChangeRequired: () => {} }

export const setSessionHandlers = (handlers) => {
  sessionHandlers = handlers
}

/** Every failed request rejects with this shape: { status, code, message, fieldErrors }. */
const toApiError = (error) => {
  const data = error.response?.data
  return {
    status: error.response?.status ?? 0,
    code: data?.code ?? 'NETWORK_ERROR',
    message:
      data?.message ??
      (error.response
        ? 'Something went wrong. Try again.'
        : 'Cannot connect to the server. Check that it is running and try again.'),
    fieldErrors: data?.fieldErrors ?? {},
  }
}

let refreshPromise = null

/** Requests that fail together share one refresh call. Resolves to { accessToken, user }. */
export const refreshSession = () => {
  refreshPromise ??= refreshClient
    .post('/auth/refresh')
    .then(({ data }) => {
      setAccessToken(data.accessToken)
      return data
    })
    .catch((error) => Promise.reject(toApiError(error)))
    .finally(() => {
      refreshPromise = null
    })
  return refreshPromise
}

axiosClient.interceptors.request.use((request) => {
  const token = getAccessToken()
  if (token) {
    request.headers.Authorization = `Bearer ${token}`
  }
  return request
})

axiosClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const request = error.config
    const canRefresh =
      error.response?.status === 401 &&
      request &&
      !request.retried &&
      !NO_REFRESH_PATHS.includes(request.url)

    if (canRefresh) {
      try {
        await refreshSession()
      } catch (refreshError) {
        // Stay logged in when the server is only unreachable.
        if (refreshError.status === 401) {
          sessionHandlers.onExpired()
        }
        return Promise.reject(refreshError)
      }
      return axiosClient({ ...request, retried: true })
    }

    const apiError = toApiError(error)
    if (apiError.code === 'PASSWORD_CHANGE_REQUIRED') {
      sessionHandlers.onPasswordChangeRequired()
    }
    return Promise.reject(apiError)
  },
)
