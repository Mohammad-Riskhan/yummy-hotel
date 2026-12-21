import { toast } from 'sonner'
import { FormDialog } from '@/components/common/FormDialog'
import { QuantityField } from '@/components/form/QuantityField'
import { TextField } from '@/components/form/TextField'
import { formatQuantity, toBaseQuantity, toInputQuantity } from '@/lib/units'
import { useAdjustStock } from '../hooks/useStock'
import { adjustmentSchema } from '../schemas/stockSchemas'

export function AdjustmentDialog({ ingredient, onClose }) {
  const adjustStock = useAdjustStock()

  return (
    <FormDialog
      title={`Count stock: ${ingredient.name}`}
      description={`The system shows ${formatQuantity(ingredient.quantity, ingredient.unit)}. Enter what you really have.`}
      initialValues={{
        countedQuantity: '',
        countedUnit: toInputQuantity(ingredient.quantity, ingredient.unit).inputUnit,
        reason: '',
      }}
      validationSchema={adjustmentSchema}
      submitLabel="Save count"
      onSubmit={async ({ countedQuantity, countedUnit, reason }) => {
        const saved = await adjustStock.mutateAsync({
          ingredientId: ingredient.id,
          countedQuantity: toBaseQuantity(countedQuantity, ingredient.unit, countedUnit),
          reason,
        })
        toast.success(`${saved.name} is now ${formatQuantity(saved.quantity, saved.unit)}.`)
      }}
      onClose={onClose}
    >
      <QuantityField
        name="countedQuantity"
        unitName="countedUnit"
        label="Counted quantity"
        unit={ingredient.unit}
      />
      <TextField name="reason" label="Reason" hint="For example: opening stock or monthly count." autoComplete="off" />
    </FormDialog>
  )
}
