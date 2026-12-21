import { StatusBadge } from '@/components/common/StatusBadge'
import { Button } from '@/components/ui/button'
import { showApiError } from '@/lib/formErrors'
import { useUpdateDeliveryStatus } from '../hooks/useOrders'
import { DELIVERY_STATUSES } from '../lib/orderLabels'

export function DeliveryStatusControl({ order }) {
  const updateStatus = useUpdateDeliveryStatus(order.id)
  const { label, tone, next } = DELIVERY_STATUSES[order.deliveryStatus]
  const canChange = next && ['OPEN', 'PAID'].includes(order.status)

  return (
    <div className="flex items-center gap-2">
      <StatusBadge tone={tone}>{label}</StatusBadge>
      {canChange && (
        <Button
          variant="outline"
          className="h-11 px-4"
          disabled={updateStatus.isPending}
          onClick={() => updateStatus.mutateAsync(next.status).catch(showApiError)}
        >
          {next.label}
        </Button>
      )}
    </div>
  )
}
