import { MoneyText } from '@/components/common/MoneyText'
import { formatMoney } from '@/lib/formatMoney'
import { PAYMENT_METHODS } from '../lib/paymentMethods'

const getDetail = ({ method, cashReceived, changeGiven, referenceNo }) =>
  method === 'CASH'
    ? `Received ${formatMoney(cashReceived)}, change ${formatMoney(changeGiven)}`
    : `Reference ${referenceNo}`

export function PaymentList({ payments }) {
  return (
    <ul className="divide-y">
      {payments.map((payment, index) => (
        // Saved payments never change, so the index is a safe key.
        <li key={index} className="flex justify-between gap-4 py-2">
          <div>
            <p className="font-medium">{PAYMENT_METHODS[payment.method].label}</p>
            <p className="text-sm text-muted-foreground">{getDetail(payment)}</p>
          </div>
          <MoneyText amount={payment.amount} />
        </li>
      ))}
    </ul>
  )
}
