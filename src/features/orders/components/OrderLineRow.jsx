import { MinusIcon, PencilIcon, PlusIcon, Trash2Icon } from 'lucide-react'
import { MoneyText } from '@/components/common/MoneyText'
import { StatusBadge } from '@/components/common/StatusBadge'
import { Button } from '@/components/ui/button'
import { formatTime } from '@/lib/formatDate'

function Note({ text }) {
  return text ? <p className="text-sm font-medium text-primary">{text}</p> : null
}

/** Not sent yet, so it can be changed freely. */
export function NewLineRow({ line, saving, onAdd, onReduce, onRemove, onEdit }) {
  const last = line.quantity === 1
  return (
    <li className="py-3">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-medium">{line.itemName}</p>
          <Note text={line.note} />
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
        <Button
          variant="outline"
          className="size-11"
          aria-label={`One more ${line.itemName}`}
          onClick={onAdd}
        >
          <PlusIcon aria-hidden />
        </Button>
        <Button variant="ghost" className="ml-auto h-11 px-3" aria-label={`Note for ${line.itemName}`} onClick={onEdit}>
          <PencilIcon aria-hidden />
          Note
        </Button>
      </div>
    </li>
  )
}

/** Sent to the kitchen. Without `onVoid`, the user is not allowed to remove it. */
export function SentLineRow({ line, onVoid }) {
  const voided = line.status === 'VOIDED'
  return (
    <li className="flex items-center gap-3 py-2">
      <span className="w-6 shrink-0 text-right font-semibold tabular-nums">{line.quantity}</span>
      <div className="min-w-0 flex-1">
        <p className={voided ? 'text-muted-foreground line-through' : 'font-medium'}>{line.itemName}</p>
        <Note text={line.note} />
        {voided ? (
          <p className="text-sm text-muted-foreground">
            <StatusBadge>Voided</StatusBadge> {line.voidReason}
          </p>
        ) : (
          <p className="text-sm text-muted-foreground">Sent {formatTime(line.sentAt)}</p>
        )}
      </div>
      {onVoid && !voided && (
        <Button variant="ghost" className="h-11 px-3 text-destructive" aria-label={`Void ${line.itemName}`} onClick={onVoid}>
          Void
        </Button>
      )}
      <MoneyText amount={voided ? 0 : line.lineNet} className={voided ? 'text-muted-foreground' : 'font-medium'} />
    </li>
  )
}
