import { StatusBadge } from '@/components/common/StatusBadge'
import { ORDER_STATUSES } from '../lib/orderLabels'

export function OrderStatusBadge({ status }) {
  return <StatusBadge tone={ORDER_STATUSES[status].tone}>{ORDER_STATUSES[status].label}</StatusBadge>
}
