import { toast } from 'sonner'
import { FormDialog } from '@/components/common/FormDialog'
import { SwitchField } from '@/components/form/SwitchField'
import { TextField } from '@/components/form/TextField'
import { useCreateSupplier, useUpdateSupplier } from '../hooks/useSuppliers'
import { supplierSchema } from '../schemas/purchaseSchemas'

/** Adds a supplier, or edits one when `supplier` is given. */
export function SupplierFormDialog({ supplier, onClose }) {
  const createSupplier = useCreateSupplier()
  const updateSupplier = useUpdateSupplier()

  const handleSubmit = async (values) => {
    if (supplier) {
      await updateSupplier.mutateAsync({ id: supplier.id, ...values })
      toast.success('Supplier saved.')
    } else {
      await createSupplier.mutateAsync(values)
      toast.success('Supplier added.')
    }
  }

  return (
    <FormDialog
      title={supplier ? `Edit ${supplier.name}` : 'Add supplier'}
      description="A shop, market or company you buy from."
      initialValues={{
        name: supplier?.name ?? '',
        phone: supplier?.phone ?? '',
        active: supplier?.active ?? true,
      }}
      validationSchema={supplierSchema}
      submitLabel={supplier ? 'Save' : 'Add supplier'}
      onSubmit={handleSubmit}
      onClose={onClose}
    >
      <TextField name="name" label="Name" autoComplete="off" />
      <TextField name="phone" label="Phone (optional)" type="tel" autoComplete="off" />
      {supplier && (
        <SwitchField name="active" label="Active" hint="Inactive suppliers cannot be used for new purchases." />
      )}
    </FormDialog>
  )
}
