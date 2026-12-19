import { ErrorState } from '@/components/common/ErrorState'
import { LoadingState } from '@/components/common/LoadingState'
import { MoneyText } from '@/components/common/MoneyText'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { formatDate, formatDateTime } from '@/lib/formatDate'
import { formatQuantity } from '@/lib/units'
import { usePurchase } from '../hooks/usePurchases'

function PurchaseLines({ purchase }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Ingredient</TableHead>
          <TableHead className="text-right">Quantity</TableHead>
          <TableHead className="text-right">Cost</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {purchase.lines.map((line) => (
          <TableRow key={line.ingredientId}>
            <TableCell className="font-medium">{line.ingredientName}</TableCell>
            <TableCell className="text-right tabular-nums">{formatQuantity(line.quantity, line.unit)}</TableCell>
            <TableCell className="text-right">
              <MoneyText amount={line.totalCost} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={2}>Total</TableCell>
          <TableCell className="text-right">
            <MoneyText amount={purchase.totalCost} />
          </TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  )
}

/** `purchase` is a row from the list; the lines are loaded when this opens. */
export function PurchaseDetailDialog({ purchase, onClose }) {
  const query = usePurchase(purchase.id)

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[85svh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {purchase.supplierName}, {formatDate(purchase.purchaseDate)}
          </DialogTitle>
          <DialogDescription>
            {purchase.invoiceNo ? `Invoice ${purchase.invoiceNo}. ` : 'No invoice number. '}
            Recorded by {purchase.createdByName} on {formatDateTime(purchase.createdAt)}.
          </DialogDescription>
        </DialogHeader>
        {query.isPending && <LoadingState />}
        {query.isError && <ErrorState message={query.error.message} onRetry={query.refetch} />}
        {query.isSuccess && <PurchaseLines purchase={query.data} />}
      </DialogContent>
    </Dialog>
  )
}
