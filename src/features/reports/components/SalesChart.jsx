import { formatDate, formatWeekday } from '@/lib/formatDate'
import { formatMoney } from '@/lib/formatMoney'
import { cn } from '@/lib/utils'
import { getScale } from '../lib/chartScale'

const formatTick = (value, isLarge) =>
  value.toLocaleString('en', isLarge ? { notation: 'compact' } : undefined)

/** Net sales per day. `days` is a list of { date, netSales }, oldest first. */
export function SalesChart({ days }) {
  const { ticks, min, max } = getScale(days.map((day) => day.netSales))
  const toPercent = (value) => ((value - min) / (max - min)) * 100
  const isLarge = Math.max(max, -min) >= 10_000

  return (
    <div className="flex gap-3 text-xs text-muted-foreground">
      <div className="relative h-52 w-9" aria-hidden>
        {ticks.map((tick) => (
          <span
            key={tick}
            className="absolute right-0 translate-y-1/2 tabular-nums"
            style={{ bottom: `${toPercent(tick)}%` }}
          >
            {formatTick(tick, isLarge)}
          </span>
        ))}
      </div>
      <div className="relative flex-1">
        <div className="absolute inset-x-0 top-0 h-52" aria-hidden>
          {ticks.map((tick) => (
            <div
              key={tick}
              className={cn('absolute inset-x-0 border-t', tick === 0 && 'border-muted-foreground/50')}
              style={{ bottom: `${toPercent(tick)}%` }}
            />
          ))}
        </div>
        <ul className="relative flex">
          {days.map(({ date, netSales }) => (
            <li
              key={date}
              tabIndex={0}
              aria-label={`${formatDate(date)}: ${formatMoney(netSales)}`}
              className="group relative flex-1 rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <div className="relative h-52">
                <div
                  className={cn(
                    'absolute left-1/2 w-6 -translate-x-1/2 bg-primary transition-opacity group-hover:opacity-80',
                    netSales < 0 ? 'rounded-b-sm' : 'rounded-t-sm',
                  )}
                  style={{
                    bottom: `${toPercent(Math.min(netSales, 0))}%`,
                    height: `${(Math.abs(netSales) / (max - min)) * 100}%`,
                  }}
                />
                <div
                  className="pointer-events-none absolute left-1/2 z-10 mb-2 hidden -translate-x-1/2 rounded-lg border bg-popover px-3 py-2 text-center whitespace-nowrap text-popover-foreground shadow-md group-hover:block group-focus-visible:block"
                  style={{ bottom: `min(${toPercent(Math.max(netSales, 0))}%, 9.5rem)` }}
                  aria-hidden
                >
                  <span className="block text-muted-foreground">{formatDate(date)}</span>
                  <span className="block text-sm font-medium">{formatMoney(netSales)}</span>
                </div>
              </div>
              <span className="mt-2 block text-center" aria-hidden>
                {formatWeekday(date)}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
