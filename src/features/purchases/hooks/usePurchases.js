import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { purchaseApi } from '@/api/purchaseApi'
import { reloadStock } from '@/features/stock/hooks/stockQueries'

const PURCHASES_KEY = ['purchases']

export const usePurchases = (page) =>
  useQuery({
    queryKey: [...PURCHASES_KEY, { page }],
    queryFn: () => purchaseApi.getPurchases(page),
    placeholderData: keepPreviousData,
  })

export const usePurchase = (id) =>
  useQuery({ queryKey: [...PURCHASES_KEY, id], queryFn: () => purchaseApi.getPurchase(id) })

export const useCreatePurchase = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: purchaseApi.createPurchase,
    onSuccess: () =>
      Promise.all([queryClient.invalidateQueries({ queryKey: PURCHASES_KEY }), reloadStock(queryClient)]),
  })
}
