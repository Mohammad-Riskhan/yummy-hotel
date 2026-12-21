import { toast } from 'sonner'
import { FormDialog } from '@/components/common/FormDialog'
import { SelectField } from '@/components/form/SelectField'
import { TextField } from '@/components/form/TextField'
import { formatMoney } from '@/lib/formatMoney'
import { useRefundOrder } from '../hooks/useOrders'
import { PAYMENT_METHOD_OPTIONS } from '../lib/paymentMethods'
import { refundSchema } from '../schemas/orderSchemas'

export function RefundDialog({ order, onClose }) {
  const refundOrder = useRefundOrder(order.id)

  return (
    <FormDialog
      title={`Refund ${formatMoney(order.total)}?`}
      description={`The full amount of order ${order.orderNo} is returned. Stock does not change. This cannot be undone.`}
      initialValues={{ reason: '', method: '' }}
      validationSchema={refundSchema}
      submitLabel="Refund"
      onSubmit={async (values) => {
        await refundOrder.mutateAsync(values)
        toast.success(`Order ${order.orderNo} refunded.`)
      }}
      onClose={onClose}
    >
      <TextField name="reason" label="Reason" autoComplete="off" />
      <SelectField name="method" label="How is the money returned?" options={PAYMENT_METHOD_OPTIONS} />
    </FormDialog>
  )
}
