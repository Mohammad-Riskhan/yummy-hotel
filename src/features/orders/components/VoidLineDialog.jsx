import { toast } from 'sonner'
import { FormDialog } from '@/components/common/FormDialog'
import { TextField } from '@/components/form/TextField'
import { useApproval } from '@/features/auth/hooks/useApproval'
import { formatMoney } from '@/lib/formatMoney'
import { useVoidLine } from '../hooks/useOrders'
import { removeSentSchema } from '../schemas/orderSchemas'
import { PreparedField } from './PreparedField'

export function VoidLineDialog({ order, line, onClose }) {
  const voidLine = useVoidLine(order.id)
  const withApproval = useApproval()

  return (
    <FormDialog
      title={`Void ${line.quantity} × ${line.itemName}?`}
      description={`${formatMoney(line.lineNet)} is taken off the bill. Tell the kitchen too.`}
      initialValues={{ reason: '', prepared: '' }}
      validationSchema={removeSentSchema}
      submitLabel="Void item"
      onSubmit={async ({ reason, prepared }) => {
        await withApproval((approver) =>
          voidLine.mutateAsync({ lineId: line.id, reason, prepared: prepared === 'true', approver }),
        )
        toast.success(`${line.itemName} voided.`)
      }}
      onClose={onClose}
    >
      <TextField name="reason" label="Reason" autoComplete="off" />
      <PreparedField />
    </FormDialog>
  )
}
