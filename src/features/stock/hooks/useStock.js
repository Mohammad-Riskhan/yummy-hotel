import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { stockApi } from '@/api/stockApi'
import { LOW_STOCK_KEY, MOVEMENTS_KEY, reloadStock } from './stockQueries'

export const useLowStock = () => useQuery({ queryKey: LOW_STOCK_KEY, queryFn: stockApi.getLowStock })

/** Without `ingredientId`, shows every ingredient. */
export const useStockMovements = (filters) =>
  useQuery({
    queryKey: [...MOVEMENTS_KEY, filters],
    queryFn: () => stockApi.getMovements(filters),
    placeholderData: keepPreviousData,
  })

const useStockMutation = (mutationFn) => {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn, onSuccess: () => reloadStock(queryClient) })
}

export const useRecordWastage = () => useStockMutation(stockApi.recordWastage)
export const useAdjustStock = () => useStockMutation(stockApi.adjustStock)
