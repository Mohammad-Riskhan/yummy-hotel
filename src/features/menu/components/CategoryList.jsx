import { useState } from 'react'
import { PlusIcon } from 'lucide-react'
import { DataTable } from '@/components/common/DataTable'
import { EmptyState } from '@/components/common/EmptyState'
import { StatusBadge } from '@/components/common/StatusBadge'
import { Button } from '@/components/ui/button'
import { useCategories } from '../hooks/useMenu'
import { CategoryFormDialog } from './CategoryFormDialog'

export function CategoryList() {
  const categories = useCategories()
  // { category? } while the form is open
  const [dialog, setDialog] = useState(null)
  const nextSortOrder = Math.max(0, ...(categories.data ?? []).map(({ sortOrder }) => sortOrder)) + 1

  const columns = [
    { key: 'order', header: 'Order', cell: (category) => category.sortOrder },
    { key: 'name', header: 'Name', cell: (category) => <span className="font-medium">{category.name}</span> },
    {
      key: 'status',
      header: 'Status',
      cell: (category) => (
        <StatusBadge tone={category.active ? 'success' : 'neutral'}>
          {category.active ? 'Active' : 'Inactive'}
        </StatusBadge>
      ),
    },
    {
      key: 'actions',
      header: <span className="sr-only">Actions</span>,
      align: 'right',
      cell: (category) => (
        <Button
          variant="ghost"
          className="h-11 px-3"
          aria-label={`Edit ${category.name}`}
          onClick={() => setDialog({ category })}
        >
          Edit
        </Button>
      ),
    },
  ]

  return (
    <>
      <div className="mb-4 flex justify-end">
        <Button className="h-11 px-5" disabled={!categories.isSuccess} onClick={() => setDialog({})}>
          <PlusIcon aria-hidden />
          Add category
        </Button>
      </div>
      <DataTable
        columns={columns}
        query={categories}
        empty={<EmptyState title="No categories yet" description="Add one first, then add your menu items to it." />}
      />
      {dialog && (
        <CategoryFormDialog
          category={dialog.category}
          nextSortOrder={nextSortOrder}
          onClose={() => setDialog(null)}
        />
      )}
    </>
  )
}
