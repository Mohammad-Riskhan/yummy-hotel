import { toast } from 'sonner'
import { FormDialog } from '@/components/common/FormDialog'
import { TextField } from '@/components/form/TextField'
import { useCancelOrder } from '../hooks/useOrders'
import { cancelUnsentSchema, removeSentSchema } from '../schemas/orderSchemas'
import { PreparedField } from './PreparedField'

export function CancelOrderDialog({ order, onClose }) {
  const cancelOrder = useCancelOrder(order.id)
  const hasSentLines = order.lines.some((line) => line.status === 'SENT')

  return (
    <FormDialog
      title={`Cancel order ${order.orderNo}?`}
      description="The whole order is cancelled. This cannot be undone."
      initialValues={{ reason: '', prepared: '' }}
      validationSchema={hasSentLines ? removeSentSchema : cancelUnsentSchema}
      submitLabel="Cancel order"
      closeLabel="Keep order"
      onSubmit={async ({ reason, prepared }) => {
        await cancelOrder.mutateAsync({ reason, prepared: hasSentLines ? prepared === 'true' : null })
        toast.success(`Order ${order.orderNo} cancelled.`)
      }}
      onClose={onClose}
    >
      <TextField name="reason" label="Reason" autoComplete="off" />
      {hasSentLines && <PreparedField />}
    </FormDialog>
  )
}
