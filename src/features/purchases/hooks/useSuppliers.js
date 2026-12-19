import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { supplierApi } from '@/api/supplierApi'

const SUPPLIERS_KEY = ['suppliers']

export const useSuppliers = () =>
  useQuery({ queryKey: SUPPLIERS_KEY, queryFn: supplierApi.getSuppliers })

const useSupplierMutation = (mutationFn) => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn,
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: SUPPLIERS_KEY }),
        // Purchases show the supplier's name.
        queryClient.invalidateQueries({ queryKey: ['purchases'] }),
      ]),
  })
}

export const useCreateSupplier = () => useSupplierMutation(supplierApi.createSupplier)
export const useUpdateSupplier = () => useSupplierMutation(supplierApi.updateSupplier)
