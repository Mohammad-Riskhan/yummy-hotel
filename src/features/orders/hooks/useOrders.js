import {
  keepPreviousData,
  useIsMutating,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query'
import { orderApi } from '@/api/orderApi'
import { reloadStock } from '@/features/stock/hooks/stockQueries'
import { TABLES_KEY } from '@/features/tables/hooks/useTables'

const LISTS_KEY = ['orders', 'list']
const orderKey = (id) => ['orders', 'detail', id]
const changeKey = (id) => ['orders', 'change', id]

export const useOrders = (filters) =>
  useQuery({
    queryKey: [...LISTS_KEY, filters],
    queryFn: () => orderApi.getOrders(filters),
    placeholderData: keepPreviousData,
  })

export const useOrder = (id) =>
  useQuery({ queryKey: orderKey(id), queryFn: () => orderApi.getOrder(id) })

const saveOrder = (queryClient, order) => {
  queryClient.setQueryData(orderKey(order.id), order)
  // Not awaited, so the next tap does not have to wait.
  queryClient.invalidateQueries({ queryKey: LISTS_KEY })
  queryClient.invalidateQueries({ queryKey: TABLES_KEY })
}

export const useCreateOrder = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: orderApi.createOrder,
    onSuccess: (order) => saveOrder(queryClient, order),
    // The table may have been taken on another screen.
    onError: () => queryClient.invalidateQueries({ queryKey: TABLES_KEY }),
  })
}

/** Changes to one order run one after another, so fast taps are saved in the right order. */
const useOrderChange = (id, mutationFn, { changesStock = false } = {}) => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: changeKey(id),
    scope: { id: `order-${id}` },
    mutationFn: (values) => mutationFn(id, values),
    onSuccess: (order) => {
      saveOrder(queryClient, order)
      if (changesStock) {
        reloadStock(queryClient)
      }
    },
    onError: () => queryClient.invalidateQueries({ queryKey: orderKey(id) }),
  })
}

/** True while any change to this order is being saved. */
export const useIsOrderSaving = (id) => useIsMutating({ mutationKey: changeKey(id) }) > 0

export const useUpdateOrder = (id) => useOrderChange(id, orderApi.updateOrder)
export const useAddLine = (id) => useOrderChange(id, orderApi.addLine)
export const useUpdateLine = (id) => useOrderChange(id, orderApi.updateLine)
export const useRemoveLine = (id) => useOrderChange(id, orderApi.removeLine)
export const useUpdateDeliveryStatus = (id) => useOrderChange(id, orderApi.updateDeliveryStatus)
export const useSetDiscount = (id) => useOrderChange(id, orderApi.setDiscount)
export const useRemoveDiscount = (id) => useOrderChange(id, orderApi.removeDiscount)
export const useRefundOrder = (id) => useOrderChange(id, orderApi.refund)
export const usePayOrder = (id) => useOrderChange(id, orderApi.pay, { changesStock: true })
export const useSendOrder = (id) => useOrderChange(id, orderApi.send, { changesStock: true })
export const useVoidLine = (id) => useOrderChange(id, orderApi.voidLine, { changesStock: true })
export const useCancelOrder = (id) => useOrderChange(id, orderApi.cancel, { changesStock: true })
