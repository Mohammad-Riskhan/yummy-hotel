import { useState } from 'react'
import { HistoryIcon, PlusIcon } from 'lucide-react'
import { Link } from 'react-router'
import { DataTable } from '@/components/common/DataTable'
import { EmptyState } from '@/components/common/EmptyState'
import { PageHeader } from '@/components/common/PageHeader'
import { SearchInput } from '@/components/common/SearchInput'
import { StatusBadge } from '@/components/common/StatusBadge'
import { Button } from '@/components/ui/button'
import { AdjustmentDialog } from '@/features/stock/components/AdjustmentDialog'
import { IngredientFormDialog } from '@/features/stock/components/IngredientFormDialog'
import { StockStatusBadge } from '@/features/stock/components/StockStatusBadge'
import { WastageDialog } from '@/features/stock/components/WastageDialog'
import { useIngredients } from '@/features/stock/hooks/useIngredients'
import { formatQuantity, formatUnitCost } from '@/lib/units'
import { PATHS } from '@/routes/paths'

const ROW_ACTIONS = [
  { label: 'Count', Dialog: AdjustmentDialog },
  { label: 'Wastage', Dialog: WastageDialog },
  { label: 'Edit', Dialog: IngredientFormDialog },
]

export default function StockPage() {
  const ingredients = useIngredients()
  const [search, setSearch] = useState('')
  // { Dialog, ingredient? } while a pop-up is open
  const [dialog, setDialog] = useState(null)

  const text = search.trim().toLowerCase()
  const filtered = ingredients.data?.filter(({ name }) => name.toLowerCase().includes(text))

  const columns = [
    { key: 'name', header: 'Ingredient', cell: ({ name }) => <span className="font-medium">{name}</span> },
    { key: 'quantity', header: 'In stock', align: 'right', cell: ({ quantity, unit }) => formatQuantity(quantity, unit) },
    {
      key: 'reorder',
      header: 'Reorder level',
      align: 'right',
      cell: ({ reorderLevel, unit }) => formatQuantity(reorderLevel, unit),
    },
    {
      key: 'cost',
      header: 'Average cost',
      align: 'right',
      cell: ({ averageCost, unit }) =>
        averageCost > 0 ? formatUnitCost(averageCost, unit) : <StatusBadge tone="warning">No cost yet</StatusBadge>,
    },
    {
      key: 'status',
      header: 'Status',
      cell: ({ active, stockStatus }) =>
        active ? <StockStatusBadge status={stockStatus} /> : <StatusBadge>Inactive</StatusBadge>,
    },
    {
      key: 'actions',
      header: <span className="sr-only">Actions</span>,
      align: 'right',
      cell: (ingredient) => (
        <div className="flex justify-end gap-1">
          {ROW_ACTIONS.map(({ label, Dialog }) => (
            <Button
              key={label}
              variant="ghost"
              className="h-11 px-3"
              aria-label={`${label} ${ingredient.name}`}
              onClick={() => setDialog({ Dialog, ingredient })}
            >
              {label}
            </Button>
          ))}
        </div>
      ),
    },
  ]

  return (
    <>
      <PageHeader
        title="Stock"
        description="Ingredients and ready-made goods used in your recipes."
        actions={
          <div className="flex gap-2">
            <Button asChild variant="outline" className="h-11 px-5">
              <Link to={PATHS.STOCK_MOVEMENTS}>
                <HistoryIcon aria-hidden />
                Movements
              </Link>
            </Button>
            <Button className="h-11 px-5" onClick={() => setDialog({ Dialog: IngredientFormDialog })}>
              <PlusIcon aria-hidden />
              Add ingredient
            </Button>
          </div>
        }
      />
      <SearchInput label="Search ingredients" value={search} onChange={setSearch} className="mb-4" />
      <DataTable
        columns={columns}
        query={{ ...ingredients, data: filtered }}
        empty={
          ingredients.data?.length === 0 ? (
            <EmptyState title="No ingredients yet" description="Add what you buy, e.g. rice, eggs or Coke bottles." />
          ) : (
            <EmptyState title="No ingredients match" description="Try another word." />
          )
        }
      />
      {dialog && <dialog.Dialog ingredient={dialog.ingredient} onClose={() => setDialog(null)} />}
    </>
  )
}
