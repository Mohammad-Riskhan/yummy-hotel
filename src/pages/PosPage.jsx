import { Link, Navigate, useParams } from 'react-router'
import { BackLink } from '@/components/common/BackLink'
import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { LoadingState } from '@/components/common/LoadingState'
import { Button } from '@/components/ui/button'
import { MenuGrid } from '@/features/orders/components/MenuGrid'
import { OrderPanel } from '@/features/orders/components/OrderPanel'
import { useAddLine, useOrder } from '@/features/orders/hooks/useOrders'
import { showApiError } from '@/lib/formErrors'
import { PATHS } from '@/routes/paths'

function Pos({ order }) {
  const addLine = useAddLine(order.id)
  const handleAdd = (item, note = null) =>
    addLine.mutateAsync({ menuItemId: item.id, quantity: 1, note }).catch(showApiError)

  return (
    // Fills the window below the top bar, so the total and buttons never scroll away.
    <div className="flex h-[calc(100svh-7rem)] min-h-[36rem] gap-6">
      <div className="flex min-w-0 flex-1 flex-col">
        <div>
          <BackLink to={PATHS.POS}>New order</BackLink>
        </div>
        <MenuGrid onAdd={handleAdd} />
      </div>
      <OrderPanel order={order} onAdd={handleAdd} />
    </div>
  )
}

export default function PosPage() {
  const id = Number(useParams().id)
  const order = useOrder(id)

  if (order.isPending) {
    return <LoadingState label="Opening order" />
  }
  if (order.error?.status === 404 || order.error?.status === 400) {
    return (
      <EmptyState
        title="This order does not exist"
        action={
          <Button asChild variant="outline" className="mt-2 h-11 px-5">
            <Link to={PATHS.POS}>Start a new order</Link>
          </Button>
        }
      />
    )
  }
  if (!order.data) {
    return <ErrorState message={order.error.message} onRetry={order.refetch} />
  }
  if (order.data.status === 'CANCELLED') {
    // Also runs right after cancelling here, ready for the next customer.
    return <Navigate to={PATHS.POS} replace />
  }
  if (order.data.status !== 'OPEN') {
    return <Navigate to={PATHS.order(id)} replace />
  }
  // The key closes pop-ups when another order opens.
  return <Pos key={id} order={order.data} />
}
