import { MoneyText } from '@/components/common/MoneyText'
import { getDiscountLabel } from '../lib/orderLabels'

function Row({ label, amount }) {
  return (
    <div className="flex justify-between text-sm text-muted-foreground">
      <dt>{label}</dt>
      <dd>
        <MoneyText amount={amount} />
      </dd>
    </div>
  )
}

/** Subtotal, bill discount and delivery are shown only when they change the total. */
export function OrderTotals({ order, label = 'Total' }) {
  const { subtotal, discount, deliveryCharge, total } = order
  return (
    <dl className="grid gap-1">
      {(discount || deliveryCharge > 0) && <Row label="Subtotal" amount={subtotal} />}
      {discount && <Row label={getDiscountLabel(discount)} amount={-discount.amount} />}
      {deliveryCharge > 0 && <Row label="Delivery charge" amount={deliveryCharge} />}
      <div className="flex items-baseline justify-between text-xl font-semibold">
        <dt>{label}</dt>
        <dd>
          <MoneyText amount={total} />
        </dd>
      </div>
    </dl>
  )
}
