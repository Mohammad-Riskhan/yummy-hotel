import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

const TONES = {
  success: 'bg-emerald-100 text-emerald-900',
  warning: 'bg-amber-100 text-amber-900',
  danger: 'bg-red-100 text-red-900',
  neutral: 'bg-muted text-muted-foreground',
}

/** Always shows text, so status is never given by colour alone. */
export function StatusBadge({ tone = 'neutral', children }) {
  return <Badge className={cn('border-transparent', TONES[tone])}>{children}</Badge>
}
