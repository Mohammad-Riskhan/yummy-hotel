import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { stockApi } from '@/api/stockApi'
import { INGREDIENTS_KEY, reloadStock } from './stockQueries'

export const useIngredients = () =>
  useQuery({ queryKey: INGREDIENTS_KEY, queryFn: stockApi.getIngredients })

const useIngredientMutation = (mutationFn) => {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn, onSuccess: () => reloadStock(queryClient) })
}

export const useCreateIngredient = () => useIngredientMutation(stockApi.createIngredient)
export const useUpdateIngredient = () => useIngredientMutation(stockApi.updateIngredient)
