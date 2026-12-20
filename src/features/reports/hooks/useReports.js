import { useMutation, useQuery } from '@tanstack/react-query'
import { reportApi } from '@/api/reportApi'

// Orders, stock and purchases all change these figures, so they are always loaded again when opened.
const ALWAYS_FRESH = { staleTime: 0 }

export const useDashboard = () =>
  useQuery({
    queryKey: ['reports', 'dashboard'],
    queryFn: reportApi.getDashboard,
    refetchInterval: 60_000,
    ...ALWAYS_FRESH,
  })

export const useReport = (name, filters, options) =>
  useQuery({
    queryKey: ['reports', name, filters],
    queryFn: () => reportApi.getReport(name, filters),
    ...ALWAYS_FRESH,
    ...options,
  })

export const useReportCsv = () =>
  useMutation({ mutationFn: ({ name, filters }) => reportApi.getReportCsv(name, filters) })
