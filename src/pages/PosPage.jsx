import { useState } from 'react'
import { ShoppingBagIcon } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router'
import { BackLink } from '@/components/common/BackLink'
import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { LoadingState } from '@/components/common/LoadingState'
import { MoneyText } from '@/components/common/MoneyText'
import { Button } from '@/components/ui/button'
import { MenuGrid } from '@/features/orders/components/MenuGrid'
import { OrderPanel } from '@/features/orders/components/OrderPanel'
import { OrderPrint } from '@/features/orders/components/OrderPrint'
import { PaidOrder } from '@/features/orders/components/PaidOrder'
import { useAddLine, useOrder } from '@/features/orders/hooks/useOrders'
import { showApiError } from '@/lib/formErrors'
import { cn } from '@/lib/utils'
import { PATHS } from '@/routes/paths'

/** Phones only: the order is on its own view, so this keeps its size and total in sight. */
function ViewOrderBar({ order, onClick }) {
  const count = order.lines
    .filter((line) => line.status !== 'VOIDED')
    .reduce((sum, line) => sum + line.quantity, 0)
  return (
    <Button className="mt-3 h-14 justify-between px-4 text-base md:hidden" onClick={onClick}>
      <span className="flex items-center gap-2">
        <ShoppingBagIcon className="size-5" aria-hidden />
        View order ({count} {count === 1 ? 'item' : 'items'})
      </span>
      <MoneyText amount={order.total} />
    </Button>
  )
}

function OpenOrder({ order, onPrint }) {
  const addLine = useAddLine(order.id)
  // Phones show the menu or the order; wider screens show both.
  const [showOrder, setShowOrder] = useState(false)
  const handleAdd = (item, note = null) =>
    addLine.mutateAsync({ menuItemId: item.id, quantity: 1, note }).catch(showApiError)

  return (
    // Fills the window below the top bar, so the total and buttons never scroll away.
    <div className="flex h-[calc(100svh-6rem)] min-h-[30rem] gap-4 sm:h-[calc(100svh-7rem)] lg:gap-6">
      <div className={cn('min-w-0 flex-1 flex-col', showOrder ? 'hidden md:flex' : 'flex')}>
        <div>
          <BackLink to={PATHS.POS}>New order</BackLink>
        </div>
        <MenuGrid onAdd={handleAdd} />
        <ViewOrderBar order={order} onClick={() => setShowOrder(true)} />
      </div>
      <OrderPanel
        order={order}
        onAdd={handleAdd}
        onPrint={onPrint}
        onShowMenu={() => setShowOrder(false)}
        className={showOrder ? 'flex' : 'hidden md:flex'}
      />
    </div>
  )
}

function Pos({ order }) {
  // Kept here, because the bill still prints after payment closes the order panel.
  const [printJob, setPrintJob] = useState(null)

  return (
    <>
      {order.status === 'OPEN' ? (
        <OpenOrder order={order} onPrint={setPrintJob} />
      ) : (
        <PaidOrder order={order} onPrint={setPrintJob} />
      )}
      <OrderPrint job={printJob} onDone={() => setPrintJob(null)} />
    </>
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
  if (order.data.status === 'REFUNDED') {
    return <Navigate to={PATHS.order(id)} replace />
  }
  // The key closes pop-ups when another order opens.
  return <Pos key={id} order={order.data} />
}
