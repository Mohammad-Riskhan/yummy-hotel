import { FormDialog } from '@/components/common/FormDialog'
import { TextField } from '@/components/form/TextField'
import { useUpdateLine } from '../hooks/useOrders'
import { lineSchema } from '../schemas/orderSchemas'

export function LineDialog({ order, line, onClose }) {
  const updateLine = useUpdateLine(order.id)

  return (
    <FormDialog
      title={line.itemName}
      description="The note is printed on the kitchen ticket."
      initialValues={{ quantity: String(line.quantity), note: line.note ?? '' }}
      validationSchema={lineSchema}
      onSubmit={({ quantity, note }) =>
        updateLine.mutateAsync({ lineId: line.id, quantity: Number(quantity), note })
      }
      onClose={onClose}
    >
      <TextField name="note" label="Kitchen note (optional)" hint="For example: less spicy." autoComplete="off" />
      <TextField name="quantity" label="Quantity" inputMode="numeric" autoComplete="off" />
    </FormDialog>
  )
}
