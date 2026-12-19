import { useNavigate } from 'react-router'
import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { MoneyText } from '@/components/common/MoneyText'
import { StatusBadge } from '@/components/common/StatusBadge'
import { Skeleton } from '@/components/ui/skeleton'
import { useTables } from '@/features/tables/hooks/useTables'
import { showApiError } from '@/lib/formErrors'
import { cn } from '@/lib/utils'
import { PATHS } from '@/routes/paths'
import { useCreateOrder } from '../hooks/useOrders'

const GRID = 'grid grid-cols-[repeat(auto-fill,minmax(11rem,1fr))] gap-3'

/** A free table starts a new order. An occupied table opens its order. */
export function TableGrid() {
  const tables = useTables()
  const createOrder = useCreateOrder()
  const navigate = useNavigate()

  if (tables.isError) {
    return <ErrorState message={tables.error.message} onRetry={tables.refetch} />
  }
  if (tables.isPending) {
    return (
      <div className={GRID}>
        {[1, 2, 3, 4].map((key) => (
          <Skeleton key={key} className="h-28 rounded-xl" />
        ))}
      </div>
    )
  }

  const active = tables.data.filter((table) => table.active)
  if (active.length === 0) {
    return (
      <div className="rounded-xl border bg-card">
        <EmptyState
          title="No tables yet"
          description="A manager can add the restaurant's tables."
        />
      </div>
    )
  }

  const openTable = async (table) => {
    if (table.openOrderId) {
      navigate(PATHS.posOrder(table.openOrderId))
      return
    }
    try {
      const order = await createOrder.mutateAsync({ type: 'DINE_IN', tableId: table.id })
      navigate(PATHS.posOrder(order.id))
    } catch (error) {
      showApiError(error)
    }
  }

  return (
    <div className={GRID}>
      {active.map((table) => {
        const occupied = Boolean(table.openOrderId)
        return (
          <button
            key={table.id}
            type="button"
            disabled={createOrder.isPending}
            onClick={() => openTable(table)}
            className={cn(
              'flex h-28 flex-col items-start justify-between rounded-xl border bg-card p-4 text-left outline-none transition-colors hover:border-primary focus-visible:ring-3 focus-visible:ring-ring/50',
              occupied && 'border-amber-300 bg-amber-50',
            )}
          >
            <span className="flex w-full items-start justify-between gap-2">
              <span className="font-semibold">{table.name}</span>
              <StatusBadge tone={occupied ? 'warning' : 'success'}>{occupied ? 'Occupied' : 'Free'}</StatusBadge>
            </span>
            <span className="text-sm text-muted-foreground">
              {occupied ? <MoneyText amount={table.openOrderTotal} /> : `${table.seats} seats`}
            </span>
          </button>
        )
      })}
    </div>
  )
}
