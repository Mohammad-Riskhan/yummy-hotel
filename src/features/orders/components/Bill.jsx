import { getMenuImageUrl } from '@/api/menuApi'
import { formatDateTime } from '@/lib/formatDate'
import { formatMoney } from '@/lib/formatMoney'
import { getDiscountLabel, ORDER_TYPES } from '../lib/orderLabels'
import { PAYMENT_METHODS } from '../lib/paymentMethods'

function Row({ label, amount, strong }) {
  return (
    <div className={strong ? 'flex justify-between text-base font-bold' : 'flex justify-between'}>
      <span>{label}</span>
      <span className="tabular-nums">{formatMoney(amount)}</span>
    </div>
  )
}

const getMark = ({ status }, copy) => {
  if (status === 'OPEN') {
    return 'UNPAID'
  }
  return [status === 'REFUNDED' && 'REFUNDED', copy && 'COPY'].filter(Boolean).join(', ')
}

/** Paper for the customer. Use inside PrintArea. */
export function Bill({ order, settings, copy }) {
  const mark = getMark(order, copy)
  const lines = order.lines.filter((line) => line.status !== 'VOIDED')
  return (
    <div className="text-xs">
      <div className="text-center">
        {settings.logoPath && (
          <img src={getMenuImageUrl(settings.logoPath)} alt="" className="mx-auto mb-1 max-h-20 max-w-40 object-contain" />
        )}
        <p className="text-lg font-bold">{settings.restaurantName}</p>
        {settings.address && <p>{settings.address}</p>}
        {settings.phone && <p>Tel: {settings.phone}</p>}
        {mark && <p className="my-1 text-base font-bold">{mark}</p>}
      </div>

      <div className="my-2 border-y border-dashed border-black py-1">
        <p>Bill no: {order.orderNo}</p>
        <p>{formatDateTime(order.paidAt ?? order.createdAt)}</p>
        <p>
          {ORDER_TYPES[order.type].label}
          {order.tableName && `, ${order.tableName}`}
        </p>
        {order.customerName && <p>Customer: {order.customerName}</p>}
        {order.type === 'DELIVERY' && (
          <p>
            {order.customerPhone}, {order.customerAddress}
          </p>
        )}
        <p>Cashier: {order.paidByName ?? order.createdByName}</p>
      </div>

      {lines.map((line) => (
        <div key={line.id} className="mb-1">
          <p className="font-semibold">{line.itemName}</p>
          <Row label={`${line.quantity} × ${formatMoney(line.unitPrice)}`} amount={line.quantity * line.unitPrice} />
          {line.discount && <Row label={getDiscountLabel(line.discount)} amount={-line.discount.amount} />}
        </div>
      ))}

      <div className="mt-1 border-t border-dashed border-black pt-1">
        <Row label="Subtotal" amount={order.subtotal} />
        {order.discount && <Row label={getDiscountLabel(order.discount)} amount={-order.discount.amount} />}
        {order.deliveryCharge > 0 && <Row label="Delivery charge" amount={order.deliveryCharge} />}
        <Row label="TOTAL" amount={order.total} strong />
      </div>

      {order.payments.length > 0 && (
        <div className="mt-1 border-t border-dashed border-black pt-1">
          {order.payments.map((payment, index) => (
            <div key={index}>
              <Row label={PAYMENT_METHODS[payment.method].label} amount={payment.amount} />
              {payment.method === 'CASH' ? (
                <>
                  <Row label="Cash received" amount={payment.cashReceived} />
                  <Row label="Change" amount={payment.changeGiven} />
                </>
              ) : (
                <p>Ref: {payment.referenceNo}</p>
              )}
            </div>
          ))}
        </div>
      )}
      {order.status === 'REFUNDED' && (
        <div className="mt-1 border-t border-dashed border-black pt-1">
          <Row label={`Refunded, ${PAYMENT_METHODS[order.refundMethod].label}`} amount={order.total} />
          <p>{formatDateTime(order.refundedAt)}</p>
        </div>
      )}
      {settings.billFooter && <p className="mt-3 text-center">{settings.billFooter}</p>}
    </div>
  )
}
