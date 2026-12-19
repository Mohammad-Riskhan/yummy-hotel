import { useFormikContext } from 'formik'
import { toast } from 'sonner'
import { FormDialog } from '@/components/common/FormDialog'
import { SelectField } from '@/components/form/SelectField'
import { TextField } from '@/components/form/TextField'
import { Button } from '@/components/ui/button'
import { useApproval } from '@/features/auth/hooks/useApproval'
import { showApiError } from '@/lib/formErrors'
import { useRemoveDiscount, useSetDiscount } from '../hooks/useOrders'
import { discountSchema } from '../schemas/orderSchemas'

const TYPES = [
  { value: 'PERCENT', label: 'Percentage' },
  { value: 'AMOUNT', label: 'Fixed amount' },
]

function DiscountFields() {
  const { values } = useFormikContext()
  return (
    <>
      <SelectField name="type" label="Type" options={TYPES} />
      <TextField
        name="value"
        label={values.type === 'PERCENT' ? 'Discount (%)' : 'Discount (Rs.)'}
        inputMode="decimal"
        autoComplete="off"
        autoFocus
      />
      <TextField name="reason" label="Reason" hint="For example: regular customer." autoComplete="off" />
    </>
  )
}

/** Discount on one line, or on the whole bill when there is no `line`. */
export function DiscountDialog({ order, line, onClose }) {
  const setDiscount = useSetDiscount(order.id)
  const removeDiscount = useRemoveDiscount(order.id)
  const withApproval = useApproval()
  const { discount } = line ?? order
  const lineId = line?.id

  const handleSubmit = async ({ type, value, reason }) => {
    await withApproval((approver) =>
      setDiscount.mutateAsync({ lineId, type, value: Number(value), reason, approver }),
    )
    toast.success('Discount saved.')
  }

  const handleRemove = async () => {
    try {
      await removeDiscount.mutateAsync(lineId)
      toast.success('Discount removed.')
      onClose()
    } catch (error) {
      showApiError(error)
    }
  }

  return (
    <FormDialog
      title={line ? `Discount on ${line.itemName}` : 'Discount on the bill'}
      description={line ? `${line.quantity} × ${line.itemName}` : 'Does not include the delivery charge.'}
      initialValues={{
        type: discount?.type ?? 'PERCENT',
        value: discount ? String(discount.value) : '',
        reason: discount?.reason ?? '',
      }}
      validationSchema={discountSchema}
      submitLabel="Save discount"
      onSubmit={handleSubmit}
      onClose={onClose}
    >
      <DiscountFields />
      {discount && (
        <Button
          type="button"
          variant="destructive"
          className="h-11"
          disabled={removeDiscount.isPending}
          onClick={handleRemove}
        >
          Remove discount
        </Button>
      )}
    </FormDialog>
  )
}
