import { useSearchParams } from 'react-router'
import { BackLink } from '@/components/common/BackLink'
import { DataTable } from '@/components/common/DataTable'
import { EmptyState } from '@/components/common/EmptyState'
import { PageHeader } from '@/components/common/PageHeader'
import { Pagination } from '@/components/common/Pagination'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useIngredients } from '@/features/stock/hooks/useIngredients'
import { useStockMovements } from '@/features/stock/hooks/useStock'
import { formatDateTime } from '@/lib/formatDate'
import { formatQuantity } from '@/lib/units'
import { PATHS } from '@/routes/paths'

const ALL = 'all'

const TYPE_LABELS = {
  PURCHASE: 'Purchase',
  SALE: 'Sale',
  VOID_RETURN: 'Returned from void',
  WASTAGE: 'Wastage',
  ADJUSTMENT: 'Stock count',
}

const columns = [
  { key: 'time', header: 'Time', cell: ({ createdAt }) => formatDateTime(createdAt) },
  {
    key: 'ingredient',
    header: 'Ingredient',
    cell: ({ ingredientName }) => <span className="font-medium">{ingredientName}</span>,
  },
  { key: 'type', header: 'Type', cell: ({ type }) => TYPE_LABELS[type] },
  {
    key: 'change',
    header: 'Change',
    align: 'right',
    cell: ({ quantityChange, unit }) =>
      `${quantityChange > 0 ? '+' : ''}${formatQuantity(quantityChange, unit)}`,
  },
  {
    key: 'after',
    header: 'Stock after',
    align: 'right',
    cell: ({ quantityAfter, unit }) => formatQuantity(quantityAfter, unit),
  },
  {
    key: 'reason',
    header: 'Reason',
    cell: ({ reason }) => (
      <span className="block max-w-56 truncate" title={reason ?? undefined}>
        {reason ?? '–'}
      </span>
    ),
  },
  { key: 'user', header: 'By', cell: ({ userName }) => userName },
]

export default function StockMovementsPage() {
  // Kept in the URL, so refresh and Back work.
  const [params, setParams] = useSearchParams()
  const ingredientId = params.get('ingredient') ?? undefined
  const page = Number(params.get('page')) || 0
  const movements = useStockMovements({ ingredientId, page })
  const ingredients = useIngredients()

  const setFilters = (nextIngredient, nextPage) =>
    setParams({
      ...(nextIngredient && { ingredient: nextIngredient }),
      ...(nextPage > 0 && { page: nextPage }),
    })

  return (
    <>
      <BackLink to={PATHS.STOCK}>Stock</BackLink>
      <PageHeader title="Stock movements" description="Every change to your stock, newest first." />
      <Select
        value={ingredientId ?? ALL}
        onValueChange={(value) => setFilters(value === ALL ? undefined : value, 0)}
      >
        <SelectTrigger className="mb-4 w-72 bg-card data-[size=default]:h-11" aria-label="Filter by ingredient">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={ALL} className="min-h-11">
            All ingredients
          </SelectItem>
          {ingredients.data?.map(({ id, name }) => (
            <SelectItem key={id} value={String(id)} className="min-h-11">
              {name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <DataTable
        columns={columns}
        query={{ ...movements, data: movements.data?.items }}
        empty={<EmptyState title="No stock changes yet" />}
      />
      <Pagination
        page={page}
        hasMore={movements.data?.hasMore}
        onChange={(nextPage) => setFilters(ingredientId, nextPage)}
      />
    </>
  )
}
