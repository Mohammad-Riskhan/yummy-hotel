import { TriangleAlertIcon } from 'lucide-react'
import { MoneyText } from '@/components/common/MoneyText'
import { cn } from '@/lib/utils'

/** `cost` is null without a recipe. A preview only; the backend works out the saved values. */
export function ProfitSummary({ price, cost, missingCosts }) {
  const profit = cost == null ? null : price - cost
  const margin = profit == null ? '–' : `${((profit / price) * 100).toFixed(1)}%`
  const loss = profit < 0 && 'text-destructive'

  return (
    <div className="rounded-xl bg-muted/60 p-4">
      <dl className="grid grid-cols-4 gap-4">
        {[
          { label: 'Selling price', value: <MoneyText amount={price} /> },
          { label: 'Recipe cost', value: <MoneyText amount={cost} /> },
          { label: 'Expected profit', value: <MoneyText amount={profit} />, className: loss },
          { label: 'Margin', value: margin, className: loss },
        ].map(({ label, value, className }) => (
          <div key={label}>
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className={cn('mt-1 text-lg font-semibold tabular-nums', className)}>{value}</dd>
          </div>
        ))}
      </dl>
      {missingCosts.length > 0 && (
        <p className="mt-3 flex items-start gap-2 text-sm">
          <TriangleAlertIcon className="mt-0.5 size-4 shrink-0 text-amber-700" aria-hidden />
          Profit looks too high, because these ingredients have no cost yet: {missingCosts.join(', ')}. Set
          it on the Stock screen.
        </p>
      )}
    </div>
  )
}
