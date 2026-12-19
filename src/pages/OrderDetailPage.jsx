import { Link, useParams } from 'react-router'
import { BackLink } from '@/components/common/BackLink'
import { ErrorState } from '@/components/common/ErrorState'
import { LoadingState } from '@/components/common/LoadingState'
import { MoneyText } from '@/components/common/MoneyText'
import { PageHeader } from '@/components/common/PageHeader'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { DeliveryStatusControl } from '@/features/orders/components/DeliveryStatusControl'
import { SentLineRow } from '@/features/orders/components/OrderLineRow'
import { OrderStatusBadge } from '@/features/orders/components/OrderStatusBadge'
import { useOrder } from '@/features/orders/hooks/useOrders'
import { getOrderTitle, ORDER_TYPES } from '@/features/orders/lib/orderLabels'
import { formatDateTime } from '@/lib/formatDate'
import { PATHS } from '@/routes/paths'

function Detail({ label, children }) {
  return (
    <div>
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="mt-0.5">{children}</dd>
    </div>
  )
}

function OrderDetail({ order }) {
  return (
    <>
      <PageHeader
        title={getOrderTitle(order)}
        description={
          <span className="flex items-center gap-2">
            Order {order.orderNo}
            <OrderStatusBadge status={order.status} />
          </span>
        }
        actions={
          order.status === 'OPEN' && (
            <Button asChild className="h-11 px-5">
              <Link to={PATHS.posOrder(order.id)}>Continue order</Link>
            </Button>
          )
        }
      />
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <Card>
          <CardHeader>
            <CardTitle>Items</CardTitle>
          </CardHeader>
          <CardContent>
            {order.lines.length === 0 ? (
              <p className="text-muted-foreground">No items were added.</p>
            ) : (
              <ul className="divide-y">
                {order.lines.map((line) => (
                  <SentLineRow key={line.id} line={line} />
                ))}
              </ul>
            )}
            <dl className="mt-4 grid gap-1 border-t pt-4">
              {order.deliveryCharge > 0 && (
                <div className="flex justify-between text-muted-foreground">
                  <dt>Delivery charge</dt>
                  <dd>
                    <MoneyText amount={order.deliveryCharge} />
                  </dd>
                </div>
              )}
              <div className="flex justify-between text-lg font-semibold">
                <dt>{order.status === 'CANCELLED' ? 'Value when cancelled' : 'Total'}</dt>
                <dd>
                  <MoneyText amount={order.total} />
                </dd>
              </div>
            </dl>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Details</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="grid gap-4">
              <Detail label="Type">{ORDER_TYPES[order.type].label}</Detail>
              <Detail label="Started">
                {formatDateTime(order.createdAt)} by {order.createdByName}
              </Detail>
              {order.customerPhone && <Detail label="Phone">{order.customerPhone}</Detail>}
              {order.customerAddress && <Detail label="Address">{order.customerAddress}</Detail>}
              {order.deliveryStatus && (
                <Detail label="Delivery">
                  <DeliveryStatusControl order={order} />
                </Detail>
              )}
              {order.status === 'CANCELLED' && (
                <Detail label="Cancelled">
                  {formatDateTime(order.cancelledAt)} by {order.cancelledByName}: {order.cancelReason}
                </Detail>
              )}
            </dl>
          </CardContent>
        </Card>
      </div>
    </>
  )
}

export default function OrderDetailPage() {
  const order = useOrder(Number(useParams().id))
  return (
    <>
      <BackLink to={PATHS.ORDERS}>Orders</BackLink>
      {order.isPending && <LoadingState />}
      {order.isError && !order.data && <ErrorState message={order.error.message} onRetry={order.refetch} />}
      {order.data && <OrderDetail order={order.data} />}
    </>
  )
}
