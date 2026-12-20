import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'

/** One headline number. `value` is undefined while it loads. */
export function StatCard({ label, value, note }) {
  return (
    <Card className="h-full">
      <CardContent className="grid gap-1">
        <p className="text-muted-foreground">{label}</p>
        {value === undefined ? (
          <Skeleton className="h-8 w-28" />
        ) : (
          <p className="text-2xl font-semibold tracking-tight whitespace-nowrap">{value}</p>
        )}
        {note && <p className="text-xs text-muted-foreground">{note}</p>}
      </CardContent>
    </Card>
  )
}
