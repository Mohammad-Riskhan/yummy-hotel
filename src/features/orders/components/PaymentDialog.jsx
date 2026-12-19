import { FieldArray, useFormikContext } from 'formik'
import { XIcon } from 'lucide-react'
import { FormDialog } from '@/components/common/FormDialog'
import { MoneyText } from '@/components/common/MoneyText'
import { MoneyField } from '@/components/form/MoneyField'
import { TextField } from '@/components/form/TextField'
import { Button } from '@/components/ui/button'
import { useApproval } from '@/features/auth/hooks/useApproval'
import { formatMoney } from '@/lib/formatMoney'
import { usePayOrder } from '../hooks/useOrders'
import {
  getCashDue,
  getCashSuggestions,
  getChange,
  getPartAmounts,
  toPayments,
  validatePayment,
} from '../lib/payment'
import { PAYMENT_METHODS } from '../lib/paymentMethods'

const newPart = (method) => ({ method, amount: '', referenceNo: '' })

function MethodButtons({ index }) {
  const { values, setFieldValue } = useFormikContext()
  return (
    <div role="group" aria-label="Payment method" className="grid grid-cols-3 gap-2">
      {Object.entries(PAYMENT_METHODS).map(([method, { label, icon: Icon }]) => {
        const selected = values.parts[index].method === method
        // All cash goes in one part, so there is one change to give back.
        const cashUsed =
          method === 'CASH' && values.parts.some((part, other) => other !== index && part.method === 'CASH')
        return (
          <Button
            key={method}
            type="button"
            variant={selected ? 'default' : 'outline'}
            className="h-12"
            aria-pressed={selected}
            disabled={cashUsed}
            onClick={() => setFieldValue(`parts[${index}].method`, method)}
          >
            <Icon aria-hidden />
            {label}
          </Button>
        )
      })}
    </div>
  )
}

function CashFields({ due }) {
  const { values, setFieldValue } = useFormikContext()
  const change = getChange(values.cashReceived, due)
  return (
    <div className="grid gap-3">
      <MoneyField name="cashReceived" label="Cash received" autoFocus />
      <div className="flex flex-wrap gap-2">
        {[due, ...getCashSuggestions(due)].map((amount, index) => (
          <Button
            key={amount}
            type="button"
            variant="outline"
            className="h-11 px-3 tabular-nums"
            onClick={() => setFieldValue('cashReceived', amount.toFixed(2))}
          >
            {index === 0 ? 'Exact' : formatMoney(amount)}
          </Button>
        ))}
      </div>
      <p className="flex items-baseline justify-between rounded-lg bg-muted px-3 py-2" aria-live="polite">
        <span>Change</span>
        <span className="text-xl font-semibold tabular-nums">
          {values.cashReceived && change >= 0 ? formatMoney(change) : '–'}
        </span>
      </p>
    </div>
  )
}

function PaymentFields({ total }) {
  const { values } = useFormikContext()
  const amounts = getPartAmounts(values.parts, total)
  const cashDue = getCashDue(values.parts, total)
  const split = values.parts.length > 1

  return (
    <FieldArray name="parts">
      {({ remove, insert }) => (
        <>
          {values.parts.map((part, index) => {
            const last = index === values.parts.length - 1
            return (
              // Parts have no id. Their values live in the form, so the index is a safe key.
              <div key={index} className={split ? 'grid gap-3 rounded-lg border p-3' : 'grid gap-3'}>
                {split && (
                  <div className="flex items-center justify-between">
                    <p className="font-medium">
                      {last ? (
                        <>
                          Rest of the bill: <MoneyText amount={Math.max(amounts[index], 0)} />
                        </>
                      ) : (
                        `Payment ${index + 1}`
                      )}
                    </p>
                    {!last && (
                      <Button
                        type="button"
                        variant="ghost"
                        className="size-11"
                        aria-label={`Remove payment ${index + 1}`}
                        onClick={() => remove(index)}
                      >
                        <XIcon aria-hidden />
                      </Button>
                    )}
                  </div>
                )}
                <MethodButtons index={index} />
                {!last && <MoneyField name={`parts[${index}].amount`} label="Amount" />}
                {part.method !== 'CASH' && (
                  <TextField
                    name={`parts[${index}].referenceNo`}
                    label="Reference number"
                    maxLength={50}
                    autoComplete="off"
                  />
                )}
              </div>
            )
          })}
          {values.parts.length < 3 && (
            <Button
              type="button"
              variant="outline"
              className="h-11"
              onClick={() => insert(values.parts.length - 1, newPart('CARD'))}
            >
              Split payment
            </Button>
          )}
          {cashDue > 0 && <CashFields due={cashDue} />}
        </>
      )}
    </FieldArray>
  )
}

/** `onPaid` receives the paid order. */
export function PaymentDialog({ order, onPaid, onClose }) {
  const payOrder = usePayOrder(order.id)
  const withApproval = useApproval()
  const { total } = order
  const free = total === 0

  const handleSubmit = async (values) => {
    const payments = toPayments(values, total)
    onPaid(await withApproval((approver) => payOrder.mutateAsync({ payments, approver })))
  }

  return (
    <FormDialog
      title={`Pay ${formatMoney(total)}`}
      description={free ? 'There is nothing to pay. This closes the order.' : `Order ${order.orderNo}`}
      initialValues={{ parts: [newPart('CASH')], cashReceived: '' }}
      validate={(values) => (free ? {} : validatePayment(values, total))}
      submitLabel={free ? 'Close order' : 'Confirm payment'}
      onSubmit={handleSubmit}
      onClose={onClose}
    >
      {!free && <PaymentFields total={total} />}
    </FormDialog>
  )
}
