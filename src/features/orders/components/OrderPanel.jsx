import { useState } from 'react'
import { ChefHatIcon, Loader2Icon, PencilIcon, PrinterIcon } from 'lucide-react'
import { toast } from 'sonner'
import { EmptyState } from '@/components/common/EmptyState'
import { MoneyText } from '@/components/common/MoneyText'
import { PrintArea } from '@/components/common/PrintArea'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { ROLES } from '@/lib/constants'
import { showApiError } from '@/lib/formErrors'
import {
  useIsOrderSaving,
  useRemoveLine,
  useSendOrder,
  useUpdateLine,
  useUpdateOrder,
} from '../hooks/useOrders'
import { getLastTicketLines } from '../lib/kitchenTicket'
import { getOrderTitle } from '../lib/orderLabels'
import { CancelOrderDialog } from './CancelOrderDialog'
import { DeliveryStatusControl } from './DeliveryStatusControl'
import { KitchenTicket } from './KitchenTicket'
import { LineDialog } from './LineDialog'
import { OrderDetailsDialog } from './OrderDetailsDialog'
import { NewLineRow, SentLineRow } from './OrderLineRow'
import { ShortageWarning } from './ShortageWarning'
import { VoidLineDialog } from './VoidLineDialog'

/** The current order: lines, total and actions. `onAdd` is shared with the menu. */
export function OrderPanel({ order, onAdd }) {
  const { user } = useAuth()
  const saving = useIsOrderSaving(order.id)
  const sendOrder = useSendOrder(order.id)
  const updateOrder = useUpdateOrder(order.id)
  const updateLine = useUpdateLine(order.id)
  const removeLine = useRemoveLine(order.id)
  // { type: 'details' | 'cancel' | 'line' | 'void', line? }
  const [dialog, setDialog] = useState(null)
  // { order, lines, copy } while a kitchen ticket is printing
  const [ticket, setTicket] = useState(null)
  const closeDialog = () => setDialog(null)

  const newLines = order.lines.filter((line) => line.status === 'NEW')
  const kitchenLines = order.lines.filter((line) => line.status !== 'NEW')
  const lastTicketLines = getLastTicketLines(order)
  const canVoid = user.role !== ROLES.CASHIER

  const handleSend = async () => {
    try {
      const sent = await sendOrder.mutateAsync()
      toast.success('Sent to the kitchen.')
      setTicket({ order: sent, lines: getLastTicketLines(sent), copy: false })
    } catch (error) {
      showApiError(error)
    }
  }

  return (
    <section aria-label="Current order" className="flex min-h-0 w-96 shrink-0 flex-col rounded-xl border bg-card">
      <header className="border-b p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h1 className="truncate text-lg font-semibold">{getOrderTitle(order)}</h1>
            <p className="text-sm text-muted-foreground">Order {order.orderNo}</p>
          </div>
          <Button
            variant="ghost"
            className="h-11 px-3"
            aria-label="Edit order details"
            onClick={() => setDialog({ type: 'details' })}
          >
            <PencilIcon aria-hidden />
            {order.type === 'DINE_IN' ? 'Move' : 'Edit'}
          </Button>
        </div>
        {order.type === 'DELIVERY' && (
          <div className="mt-2 grid gap-2">
            <p className="text-sm text-muted-foreground">
              {order.customerPhone}, {order.customerAddress}
            </p>
            <DeliveryStatusControl order={order} />
          </div>
        )}
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto px-4">
        {order.lines.length === 0 && (
          <EmptyState title="No items yet" description="Tap an item on the left to add it." />
        )}
        {newLines.length > 0 && (
          <ul aria-label="New items" className="divide-y">
            {newLines.map((line) => (
              <NewLineRow
                key={line.id}
                line={line}
                saving={saving}
                onAdd={() => onAdd({ id: line.menuItemId }, line.note)}
                onReduce={() =>
                  updateLine
                    .mutateAsync({ lineId: line.id, quantity: line.quantity - 1, note: line.note })
                    .catch(showApiError)
                }
                onRemove={() => removeLine.mutateAsync(line.id).catch(showApiError)}
                onEdit={() => setDialog({ type: 'line', line })}
              />
            ))}
          </ul>
        )}
        {kitchenLines.length > 0 && (
          <>
            <h2 className="mt-3 text-sm font-medium text-muted-foreground">Sent to the kitchen</h2>
            <ul aria-label="Sent items" className="divide-y">
              {kitchenLines.map((line) => (
                <SentLineRow
                  key={line.id}
                  line={line}
                  onVoid={canVoid ? () => setDialog({ type: 'void', line }) : undefined}
                />
              ))}
            </ul>
          </>
        )}
      </div>

      <footer className="grid gap-3 border-t p-4">
        <ShortageWarning shortages={order.shortages} />
        {order.deliveryCharge > 0 && (
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Delivery charge</span>
            <MoneyText amount={order.deliveryCharge} />
          </div>
        )}
        <div className="flex items-baseline justify-between text-xl font-semibold">
          <span>Total</span>
          <MoneyText amount={order.total} />
        </div>
        <Button className="h-14 text-base" disabled={newLines.length === 0 || saving} onClick={handleSend}>
          {sendOrder.isPending ? (
            <Loader2Icon className="size-5 animate-spin" aria-hidden />
          ) : (
            <ChefHatIcon className="size-5" aria-hidden />
          )}
          Send to kitchen
        </Button>
        <div className="grid grid-cols-2 gap-2">
          <Button
            variant="outline"
            className="h-11"
            disabled={lastTicketLines.length === 0}
            onClick={() => setTicket({ order, lines: lastTicketLines, copy: true })}
          >
            <PrinterIcon aria-hidden />
            Reprint ticket
          </Button>
          <Button variant="destructive" className="h-11" onClick={() => setDialog({ type: 'cancel' })}>
            Cancel order
          </Button>
        </div>
      </footer>

      {dialog?.type === 'details' && (
        <OrderDetailsDialog
          type={order.type}
          order={order}
          title={`Order ${order.orderNo}`}
          description={
            order.type === 'DINE_IN' ? 'Move the order to another table or add a name.' : "Change the customer's details."
          }
          submitLabel="Save"
          onSubmit={(values) => updateOrder.mutateAsync({ ...values, version: order.version })}
          onClose={closeDialog}
        />
      )}
      {dialog?.type === 'line' && <LineDialog order={order} line={dialog.line} onClose={closeDialog} />}
      {dialog?.type === 'void' && <VoidLineDialog order={order} line={dialog.line} onClose={closeDialog} />}
      {dialog?.type === 'cancel' && <CancelOrderDialog order={order} onClose={closeDialog} />}
      {ticket && (
        <PrintArea onDone={() => setTicket(null)}>
          <KitchenTicket {...ticket} />
        </PrintArea>
      )}
    </section>
  )
}
