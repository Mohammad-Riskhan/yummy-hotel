import { CircleCheckIcon, PrinterIcon } from 'lucide-react'
import { Link } from 'react-router'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { formatMoney } from '@/lib/formatMoney'
import { PATHS } from '@/routes/paths'
import { getOrderTitle } from '../lib/orderLabels'
import { PaymentList } from './PaymentList'

/** Shown after payment: the change to give back, and the way to the next order. */
export function PaidOrder({ order, onPrint }) {
  const change = order.payments.find(({ method }) => method === 'CASH')?.changeGiven ?? 0
  return (
    <Card className="mx-auto mt-6 max-w-lg">
      <CardContent className="grid gap-6 p-6">
        <div className="text-center">
          <CircleCheckIcon className="mx-auto size-10 text-emerald-700" aria-hidden />
          <h1 className="mt-2 text-xl font-semibold">Paid {formatMoney(order.total)}</h1>
          <p className="text-muted-foreground">
            {getOrderTitle(order)}, order {order.orderNo}
          </p>
        </div>
        {change > 0 && (
          <div className="rounded-xl bg-accent p-4 text-center" role="status">
            <p>Change to give</p>
            <p className="text-4xl font-semibold text-primary tabular-nums">{formatMoney(change)}</p>
          </div>
        )}
        <PaymentList payments={order.payments} />
        <div className="grid gap-2">
          <Button asChild className="h-14 text-base">
            <Link to={PATHS.POS} autoFocus>
              New order
            </Link>
          </Button>
          <div className="grid grid-cols-2 gap-2">
            <Button variant="outline" className="h-11" onClick={() => onPrint({ order, bill: true, copy: true })}>
              <PrinterIcon aria-hidden />
              Print again
            </Button>
            <Button asChild variant="outline" className="h-11">
              <Link to={PATHS.order(order.id)}>View order</Link>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
