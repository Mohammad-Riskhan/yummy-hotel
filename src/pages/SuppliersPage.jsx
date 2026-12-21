import { useState } from 'react'
import { PlusIcon } from 'lucide-react'
import { DataTable } from '@/components/common/DataTable'
import { EmptyState } from '@/components/common/EmptyState'
import { PageHeader } from '@/components/common/PageHeader'
import { StatusBadge } from '@/components/common/StatusBadge'
import { Button } from '@/components/ui/button'
import { SupplierFormDialog } from '@/features/purchases/components/SupplierFormDialog'
import { useSuppliers } from '@/features/purchases/hooks/useSuppliers'

export default function SuppliersPage() {
  const suppliers = useSuppliers()
  // { supplier? } while the form is open
  const [dialog, setDialog] = useState(null)

  const columns = [
    { key: 'name', header: 'Name', cell: ({ name }) => <span className="font-medium">{name}</span> },
    { key: 'phone', header: 'Phone', cell: ({ phone }) => phone ?? '–' },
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
      cell: (supplier) => (
        <Button
          variant="ghost"
          className="h-11 px-3"
          aria-label={`Edit ${supplier.name}`}
          onClick={() => setDialog({ supplier })}
        >
          Edit
        </Button>
      ),
    },
  ]

  return (
    <>
      <PageHeader
        title="Suppliers"
        description="Shops and companies you buy ingredients from."
        actions={
          <Button className="h-11 px-5" onClick={() => setDialog({})}>
            <PlusIcon aria-hidden />
            Add supplier
          </Button>
        }
      />
      <DataTable
        columns={columns}
        query={suppliers}
        empty={<EmptyState title="No suppliers yet" description="Add one to record your first purchase." />}
      />
      {dialog && <SupplierFormDialog supplier={dialog.supplier} onClose={() => setDialog(null)} />}
    </>
  )
}
