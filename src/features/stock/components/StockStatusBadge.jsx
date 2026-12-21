import { StatusBadge } from '@/components/common/StatusBadge'

const STATUSES = {
  OK: { tone: 'success', label: 'In stock' },
  LOW: { tone: 'warning', label: 'Low' },
  OUT: { tone: 'danger', label: 'Out' },
}

export function StockStatusBadge({ status }) {
  return <StatusBadge tone={STATUSES[status].tone}>{STATUSES[status].label}</StatusBadge>
}
