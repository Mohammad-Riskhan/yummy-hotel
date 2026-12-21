import { formatMoney } from '@/lib/formatMoney'
import { cn } from '@/lib/utils'

/** Shows "–" when there is no amount. */
export function MoneyText({ amount, className }) {
  return (
    <span className={cn('whitespace-nowrap tabular-nums', className)}>
      {amount == null ? '–' : formatMoney(amount)}
    </span>
  )
}
