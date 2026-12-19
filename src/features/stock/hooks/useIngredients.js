import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { stockApi } from '@/api/stockApi'

const INGREDIENTS_KEY = ['ingredients']

export const useIngredients = () =>
  useQuery({ queryKey: INGREDIENTS_KEY, queryFn: stockApi.getIngredients })

const useIngredientMutation = (mutationFn) => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn,
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: INGREDIENTS_KEY }),
        // Names and costs are also shown on menu items and recipes.
        queryClient.invalidateQueries({ queryKey: ['menu-items'] }),
      ]),
  })
}

export const useCreateIngredient = () => useIngredientMutation(stockApi.createIngredient)
export const useUpdateIngredient = () => useIngredientMutation(stockApi.updateIngredient)
