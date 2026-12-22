import { useState } from 'react'
import {
  BanknoteIcon,
  ChefHatIcon,
  EllipsisIcon,
  Loader2Icon,
  PencilIcon,
  PercentIcon,
  PlusIcon,
  PrinterIcon,
  Trash2Icon,
} from 'lucide-react'
import { toast } from 'sonner'
import { EmptyState } from '@/components/common/EmptyState'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { showApiError } from '@/lib/formErrors'
import { cn } from '@/lib/utils'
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
import { DiscountDialog } from './DiscountDialog'
import { LineDialog } from './LineDialog'
import { OrderDetailsDialog } from './OrderDetailsDialog'
import { NewLineRow, SentLineRow } from './OrderLineRow'
import { OrderTotals } from './OrderTotals'
import { PaymentDialog } from './PaymentDialog'
import { ShortageWarning } from './ShortageWarning'
import { VoidLineDialog } from './VoidLineDialog'

/**
 * The current order: lines, total and actions. `onAdd` is shared with the menu.
 * `onPrint` receives a job for OrderPrint. `onShowMenu` goes back to the menu on phones.
 */
export function OrderPanel({ order, onAdd, onPrint, onShowMenu, className }) {
  const saving = useIsOrderSaving(order.id)
  const sendOrder = useSendOrder(order.id)
  const updateOrder = useUpdateOrder(order.id)
  const updateLine = useUpdateLine(order.id)
  const removeLine = useRemoveLine(order.id)
  // { type: 'details' | 'cancel' | 'line' | 'void' | 'discount' | 'pay', line? }
  const [dialog, setDialog] = useState(null)
  const closeDialog = () => setDialog(null)

  const newLines = order.lines.filter((line) => line.status === 'NEW')
  const kitchenLines = order.lines.filter((line) => line.status !== 'NEW')
  const lastTicketLines = getLastTicketLines(order)
  const hasItems = newLines.length > 0 || lastTicketLines.length > 0

  const handleSend = async () => {
    try {
      const sent = await sendOrder.mutateAsync()
      toast.success('Sent to the kitchen.')
      onPrint({ order: sent, ticketLines: getLastTicketLines(sent) })
    } catch (error) {
      showApiError(error)
    }
  }

  // Paying also sends the new lines, so their ticket prints with the bill.
  const handlePaid = (paid) =>
    onPrint({ order: paid, ticketLines: newLines.length > 0 ? getLastTicketLines(paid) : [], bill: true })

  return (
    <section
      aria-label="Current order"
      className={cn('flex min-h-0 w-full shrink-0 flex-col rounded-xl border bg-card md:w-80 lg:w-96', className)}
    >
      <header className="border-b p-4">
        <Button variant="outline" className="mb-3 h-11 w-full md:hidden" onClick={onShowMenu}>
          <PlusIcon aria-hidden />
          Add items from the menu
        </Button>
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
          <EmptyState title="No items yet" description="Tap an item on the menu to add it." />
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
                onDiscount={() => setDialog({ type: 'discount', line })}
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
                  onDiscount={() => setDialog({ type: 'discount', line })}
                  onVoid={() => setDialog({ type: 'void', line })}
                />
              ))}
            </ul>
          </>
        )}
      </div>

      <footer className="grid gap-3 border-t p-4">
        <ShortageWarning shortages={order.shortages} />
        <OrderTotals order={order} />
        <div className="grid grid-cols-2 gap-2">
          <Button
            variant="outline"
            className="h-14 border-primary text-base text-primary"
            disabled={newLines.length === 0 || saving}
            onClick={handleSend}
          >
            {sendOrder.isPending ? (
              <Loader2Icon className="size-5 animate-spin" aria-hidden />
            ) : (
              <ChefHatIcon className="size-5" aria-hidden />
            )}
            Send to kitchen
          </Button>
          <Button
            className="h-14 text-base"
            disabled={!hasItems || saving}
            onClick={() => setDialog({ type: 'pay' })}
          >
            <BanknoteIcon className="size-5" aria-hidden />
            Pay
          </Button>
        </div>
        <div className="grid grid-cols-3 gap-2">
          <Button
            variant="outline"
            className="h-11"
            disabled={!hasItems}
            onClick={() => setDialog({ type: 'discount' })}
          >
            <PercentIcon aria-hidden />
            Discount
          </Button>
          <Button
            variant="outline"
            className="h-11"
            disabled={!hasItems || saving}
            onClick={() => onPrint({ order, bill: true })}
          >
            <PrinterIcon aria-hidden />
            Print bill
          </Button>
          <DropdownMenu modal={false}>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="h-11">
                <EllipsisIcon aria-hidden />
                More
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuItem
                className="h-11"
                disabled={lastTicketLines.length === 0}
                onSelect={() => onPrint({ order, ticketLines: lastTicketLines, copy: true })}
              >
                <ChefHatIcon aria-hidden />
                Reprint kitchen ticket
              </DropdownMenuItem>
              <DropdownMenuItem
                className="h-11"
                variant="destructive"
                onSelect={() => setDialog({ type: 'cancel' })}
              >
                <Trash2Icon aria-hidden />
                Cancel order
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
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
      {dialog?.type === 'discount' && (
        <DiscountDialog order={order} line={dialog.line} onClose={closeDialog} />
      )}
      {dialog?.type === 'pay' && <PaymentDialog order={order} onPaid={handlePaid} onClose={closeDialog} />}
      {dialog?.type === 'void' && <VoidLineDialog order={order} line={dialog.line} onClose={closeDialog} />}
      {dialog?.type === 'cancel' && <CancelOrderDialog order={order} onClose={closeDialog} />}
    </section>
  )
}
