import { QueryClient } from '@tanstack/react-query'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      // Retry once, and only when the server could not be reached.
      retry: (failureCount, error) => error.status === 0 && failureCount < 1,
      networkMode: 'always',
    },
    // The server is on this PC, so work even when Windows reports no internet.
    mutations: { retry: false, networkMode: 'always' },
  },
})
