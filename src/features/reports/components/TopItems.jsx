import { formatMoney } from '@/lib/formatMoney'

/** Best-selling items. The bar shows the quantity compared with the first item. */
export function TopItems({ items }) {
  const highest = items[0].quantity
  return (
    <ol className="grid gap-3">
      {items.map(({ name, quantity, sales }, index) => (
        <li key={index} className="grid gap-1">
          <div className="flex items-baseline justify-between gap-3">
            <span className="min-w-0 truncate font-medium" title={name}>
              {name}
            </span>
            <span className="whitespace-nowrap tabular-nums">{quantity.toLocaleString('en-LK')} sold</span>
          </div>
          <div className="h-2" aria-hidden>
            <div className="h-full rounded-r-sm bg-primary" style={{ width: `${(quantity / highest) * 100}%` }} />
          </div>
          <span className="text-xs text-muted-foreground tabular-nums">{formatMoney(sales)}</span>
        </li>
      ))}
    </ol>
  )
}
