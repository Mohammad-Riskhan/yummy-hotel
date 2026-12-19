import { CircleCheckIcon, TriangleAlertIcon } from 'lucide-react'
import { Link } from 'react-router'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { PATHS } from '@/routes/paths'
import { useLowStock } from '../hooks/useStock'

/** Number of low and out ingredients, shown in the top bar on every screen. */
export function LowStockLink() {
  const { data } = useLowStock()
  if (!data) {
    return null
  }
  const out = data.filter((ingredient) => ingredient.stockStatus === 'OUT').length
  const low = data.length - out
  const text = [low > 0 && `${low} low`, out > 0 && `${out} out`].filter(Boolean).join(', ')

  return (
    <Button
      asChild
      variant="ghost"
      className={cn('h-11 gap-2 px-3', text && 'bg-amber-100 text-amber-900 hover:bg-amber-200 hover:text-amber-900')}
    >
      <Link to={PATHS.LOW_STOCK}>
        {text ? <TriangleAlertIcon aria-hidden /> : <CircleCheckIcon aria-hidden />}
        {text ? `Stock: ${text}` : 'Stock OK'}
      </Link>
    </Button>
  )
}
