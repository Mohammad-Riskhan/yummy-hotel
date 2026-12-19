import { Link } from 'react-router'
import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { LoadingState } from '@/components/common/LoadingState'
import { MoneyText } from '@/components/common/MoneyText'
import { formatTime } from '@/lib/formatDate'
import { PATHS } from '@/routes/paths'
import { useOrders } from '../hooks/useOrders'
import { getOrderTitle, ORDER_TYPES } from '../lib/orderLabels'

/** Open takeaway and delivery orders. Dine-in orders are opened from their table. */
export function OpenOrderList() {
  const orders = useOrders({ status: 'OPEN', page: 0 })

  if (orders.isError) {
    return <ErrorState message={orders.error.message} onRetry={orders.refetch} />
  }
  if (orders.isPending) {
    return <LoadingState />
  }
  const open = orders.data.items.filter((order) => order.type !== 'DINE_IN')
  if (open.length === 0) {
    return <EmptyState title="None open" description="Takeaway and delivery orders wait here until they are paid." />
  }
  return (
    <ul className="divide-y">
      {open.map((order) => {
        const Icon = ORDER_TYPES[order.type].icon
        return (
          <li key={order.id}>
            <Link
              to={PATHS.posOrder(order.id)}
              className="flex min-h-16 items-center gap-3 px-4 py-2 outline-none hover:bg-muted/60 focus-visible:bg-muted"
            >
              <Icon className="size-5 shrink-0 text-muted-foreground" aria-hidden />
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium">{getOrderTitle(order)}</span>
                <span className="block text-sm text-muted-foreground">
                  {order.orderNo}, {formatTime(order.createdAt)}
                </span>
              </span>
              <MoneyText amount={order.total} className="font-medium" />
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
