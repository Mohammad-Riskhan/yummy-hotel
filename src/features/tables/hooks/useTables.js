import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { tableApi } from '@/api/tableApi'

export const TABLES_KEY = ['tables']

export const useTables = () => useQuery({ queryKey: TABLES_KEY, queryFn: tableApi.getTables })

const useTableMutation = (mutationFn) => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: TABLES_KEY }),
  })
}

export const useCreateTable = () => useTableMutation(tableApi.createTable)
export const useUpdateTable = () => useTableMutation(tableApi.updateTable)
