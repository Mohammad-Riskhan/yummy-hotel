import { useState } from 'react'
import { PrinterIcon } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { BackLink } from '@/components/common/BackLink'
import { ErrorState } from '@/components/common/ErrorState'
import { LoadingState } from '@/components/common/LoadingState'
import { PageHeader } from '@/components/common/PageHeader'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { DeliveryStatusControl } from '@/features/orders/components/DeliveryStatusControl'
import { SentLineRow } from '@/features/orders/components/OrderLineRow'
import { OrderPrint } from '@/features/orders/components/OrderPrint'
import { OrderStatusBadge } from '@/features/orders/components/OrderStatusBadge'
import { OrderTotals } from '@/features/orders/components/OrderTotals'
import { PaymentList } from '@/features/orders/components/PaymentList'
import { RefundDialog } from '@/features/orders/components/RefundDialog'
import { useOrder } from '@/features/orders/hooks/useOrders'
import { getOrderTitle, ORDER_TYPES } from '@/features/orders/lib/orderLabels'
import { PAYMENT_METHODS } from '@/features/orders/lib/paymentMethods'
import { ROLES } from '@/lib/constants'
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

function OrderActions({ order, onPrint, onRefund }) {
  const { user } = useAuth()
  if (order.status === 'OPEN') {
    return (
      <Button asChild className="h-11 px-5">
        <Link to={PATHS.posOrder(order.id)}>Continue order</Link>
      </Button>
    )
  }
  if (order.status === 'CANCELLED') {
    return null
  }
  return (
    <div className="flex gap-2">
      {order.status === 'PAID' && user.role !== ROLES.CASHIER && (
        <Button variant="destructive" className="h-11 px-5" onClick={onRefund}>
          Refund
        </Button>
      )}
      <Button variant="outline" className="h-11 px-5" onClick={onPrint}>
        <PrinterIcon aria-hidden />
        Print bill copy
      </Button>
    </div>
  )
}

function OrderDetail({ order }) {
  const [printJob, setPrintJob] = useState(null)
  const [refunding, setRefunding] = useState(false)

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
          <OrderActions
            order={order}
            onPrint={() => setPrintJob({ order, bill: true, copy: true })}
            onRefund={() => setRefunding(true)}
          />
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
            <div className="mt-4 border-t pt-4">
              <OrderTotals order={order} label={order.status === 'CANCELLED' ? 'Value when cancelled' : 'Total'} />
            </div>
            {order.payments.length > 0 && (
              <div className="mt-4 border-t pt-4">
                <h2 className="font-semibold">Payments</h2>
                <PaymentList payments={order.payments} />
              </div>
            )}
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
              {order.discount && <Detail label="Reason for the bill discount">{order.discount.reason}</Detail>}
              {order.paidAt && (
                <Detail label="Paid">
                  {formatDateTime(order.paidAt)} to {order.paidByName}
                </Detail>
              )}
              {order.status === 'REFUNDED' && (
                <Detail label={`Refunded, ${PAYMENT_METHODS[order.refundMethod].label}`}>
                  {formatDateTime(order.refundedAt)} by {order.refundedByName}: {order.refundReason}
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
      {refunding && <RefundDialog order={order} onClose={() => setRefunding(false)} />}
      <OrderPrint job={printJob} onDone={() => setPrintJob(null)} />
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
