import { useState } from 'react'
import { PlusIcon } from 'lucide-react'
import { DataTable } from '@/components/common/DataTable'
import { EmptyState } from '@/components/common/EmptyState'
import { PageHeader } from '@/components/common/PageHeader'
import { SearchInput } from '@/components/common/SearchInput'
import { StatusBadge } from '@/components/common/StatusBadge'
import { Button } from '@/components/ui/button'
import { IngredientFormDialog } from '@/features/stock/components/IngredientFormDialog'
import { useIngredients } from '@/features/stock/hooks/useIngredients'
import { formatQuantity, formatUnitCost } from '@/lib/units'

export default function StockPage() {
  const ingredients = useIngredients()
  const [search, setSearch] = useState('')
  // { ingredient? } while the form is open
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
      cell: ({ active }) => (
        <StatusBadge tone={active ? 'success' : 'neutral'}>{active ? 'Active' : 'Inactive'}</StatusBadge>
      ),
    },
    {
      key: 'actions',
      header: <span className="sr-only">Actions</span>,
      align: 'right',
      cell: (ingredient) => (
        <Button
          variant="ghost"
          className="h-11 px-3"
          aria-label={`Edit ${ingredient.name}`}
          onClick={() => setDialog({ ingredient })}
        >
          Edit
        </Button>
      ),
    },
  ]

  return (
    <>
      <PageHeader
        title="Stock"
        description="Ingredients and ready-made goods used in your recipes."
        actions={
          <Button className="h-11 px-5" onClick={() => setDialog({})}>
            <PlusIcon aria-hidden />
            Add ingredient
          </Button>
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
      {dialog && <IngredientFormDialog ingredient={dialog.ingredient} onClose={() => setDialog(null)} />}
    </>
  )
}
