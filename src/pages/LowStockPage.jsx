import { DataTable } from '@/components/common/DataTable'
import { EmptyState } from '@/components/common/EmptyState'
import { PageHeader } from '@/components/common/PageHeader'
import { StockStatusBadge } from '@/features/stock/components/StockStatusBadge'
import { useLowStock } from '@/features/stock/hooks/useStock'
import { formatQuantity } from '@/lib/units'

const columns = [
  { key: 'name', header: 'Ingredient', cell: ({ name }) => <span className="font-medium">{name}</span> },
  { key: 'status', header: 'Status', cell: ({ stockStatus }) => <StockStatusBadge status={stockStatus} /> },
  { key: 'quantity', header: 'In stock', align: 'right', cell: ({ quantity, unit }) => formatQuantity(quantity, unit) },
  {
    key: 'reorder',
    header: 'Reorder level',
    align: 'right',
    cell: ({ reorderLevel, unit }) => formatQuantity(reorderLevel, unit),
  },
]

export default function LowStockPage() {
  return (
    <>
      <PageHeader title="Low stock" description="Ingredients to buy soon. Items that have run out come first." />
      <DataTable
        columns={columns}
        query={useLowStock()}
        empty={<EmptyState title="Nothing is low" description="Every ingredient is above its reorder level." />}
      />
    </>
  )
}
