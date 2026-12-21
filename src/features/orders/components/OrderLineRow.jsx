import { EllipsisVerticalIcon, MinusIcon, PencilIcon, PercentIcon, PlusIcon, Trash2Icon } from 'lucide-react'
import { MoneyText } from '@/components/common/MoneyText'
import { StatusBadge } from '@/components/common/StatusBadge'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { formatTime } from '@/lib/formatDate'
import { getDiscountLabel } from '../lib/orderLabels'

function LineNotes({ line }) {
  return (
    <>
      {line.note && <p className="text-sm font-medium text-primary">{line.note}</p>}
      {line.discount && line.status !== 'VOIDED' && (
        <p className="text-sm text-muted-foreground">
          {getDiscountLabel(line.discount)}: <MoneyText amount={-line.discount.amount} />
        </p>
      )}
    </>
  )
}

/** Not sent yet, so it can be changed freely. */
export function NewLineRow({ line, saving, onAdd, onReduce, onRemove, onEdit, onDiscount }) {
  const last = line.quantity === 1
  return (
    <li className="py-3">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-medium">{line.itemName}</p>
          <LineNotes line={line} />
        </div>
        <MoneyText amount={line.lineNet} className="font-medium" />
      </div>
      <div className="mt-2 flex items-center gap-1">
        <Button
          variant="outline"
          className="size-11"
          // Reducing uses the quantity on the screen, so wait until it is up to date.
          disabled={saving}
          aria-label={last ? `Remove ${line.itemName}` : `One less ${line.itemName}`}
          onClick={last ? onRemove : onReduce}
        >
          {last ? <Trash2Icon aria-hidden /> : <MinusIcon aria-hidden />}
        </Button>
        <span className="w-10 text-center font-semibold tabular-nums">
          <span className="sr-only">Quantity </span>
          {line.quantity}
        </span>
        <Button variant="outline" className="size-11" aria-label={`One more ${line.itemName}`} onClick={onAdd}>
          <PlusIcon aria-hidden />
        </Button>
        <Button
          variant="ghost"
          className="ml-auto h-11 px-2"
          aria-label={`Discount on ${line.itemName}`}
          onClick={onDiscount}
        >
          <PercentIcon aria-hidden />
          Discount
        </Button>
        <Button variant="ghost" className="h-11 px-2" aria-label={`Note for ${line.itemName}`} onClick={onEdit}>
          <PencilIcon aria-hidden />
          Note
        </Button>
      </div>
    </li>
  )
}

function SentLineMenu({ line, onDiscount, onVoid }) {
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="size-11" aria-label={`Change ${line.itemName}`}>
          <EllipsisVerticalIcon aria-hidden />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44">
        <DropdownMenuItem className="h-11" onSelect={onDiscount}>
          <PercentIcon aria-hidden />
          Discount
        </DropdownMenuItem>
        <DropdownMenuItem className="h-11" variant="destructive" onSelect={onVoid}>
          <Trash2Icon aria-hidden />
          Void
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/** Sent to the kitchen. `onDiscount` and `onVoid` are left out where the order is only shown. */
export function SentLineRow({ line, onDiscount, onVoid }) {
  const voided = line.status === 'VOIDED'
  return (
    <li className="flex items-center gap-3 py-2">
      <span className="w-6 shrink-0 text-right font-semibold tabular-nums">{line.quantity}</span>
      <div className="min-w-0 flex-1">
        <p className={voided ? 'text-muted-foreground line-through' : 'font-medium'}>{line.itemName}</p>
        <LineNotes line={line} />
        {voided && (
          <p className="text-sm text-muted-foreground">
            <StatusBadge>Voided</StatusBadge> {line.voidReason}
          </p>
        )}
        {line.status === 'SENT' && <p className="text-sm text-muted-foreground">Sent {formatTime(line.sentAt)}</p>}
        {line.status === 'NEW' && <p className="text-sm text-muted-foreground">Not sent</p>}
      </div>
      <MoneyText amount={voided ? 0 : line.lineNet} className={voided ? 'text-muted-foreground' : 'font-medium'} />
      {onVoid && !voided && <SentLineMenu line={line} onDiscount={onDiscount} onVoid={onVoid} />}
    </li>
  )
}
