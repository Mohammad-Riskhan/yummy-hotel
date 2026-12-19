import { toast } from 'sonner'
import { FormDialog } from '@/components/common/FormDialog'
import { QuantityField } from '@/components/form/QuantityField'
import { TextField } from '@/components/form/TextField'
import { formatQuantity, toBaseQuantity } from '@/lib/units'
import { useRecordWastage } from '../hooks/useStock'
import { wastageSchema } from '../schemas/stockSchemas'

export function WastageDialog({ ingredient, onClose }) {
  const recordWastage = useRecordWastage()

  return (
    <FormDialog
      title={`Record wastage: ${ingredient.name}`}
      description={`In stock now: ${formatQuantity(ingredient.quantity, ingredient.unit)}. The wasted amount is taken off.`}
      initialValues={{ quantity: '', quantityUnit: 'BASE', reason: '' }}
      validationSchema={wastageSchema}
      submitLabel="Record wastage"
      onSubmit={async ({ quantity, quantityUnit, reason }) => {
        const saved = await recordWastage.mutateAsync({
          ingredientId: ingredient.id,
          quantity: toBaseQuantity(quantity, ingredient.unit, quantityUnit),
          reason,
        })
        toast.success(`Wastage recorded. ${saved.name}: ${formatQuantity(saved.quantity, saved.unit)} left.`)
      }}
      onClose={onClose}
    >
      <QuantityField name="quantity" unitName="quantityUnit" label="Wasted quantity" unit={ingredient.unit} />
      <TextField name="reason" label="Reason" hint="For example: expired, spilled or burnt." autoComplete="off" />
    </FormDialog>
  )
}
