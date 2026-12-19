import { useState } from 'react'
import { PlusIcon } from 'lucide-react'
import { BackLink } from '@/components/common/BackLink'
import { DataTable } from '@/components/common/DataTable'
import { EmptyState } from '@/components/common/EmptyState'
import { PageHeader } from '@/components/common/PageHeader'
import { StatusBadge } from '@/components/common/StatusBadge'
import { Button } from '@/components/ui/button'
import { TableFormDialog } from '@/features/tables/components/TableFormDialog'
import { useTables } from '@/features/tables/hooks/useTables'
import { PATHS } from '@/routes/paths'

export default function TableSetupPage() {
  const tables = useTables()
  // { table? } while the form is open
  const [dialog, setDialog] = useState(null)

  const columns = [
    { key: 'name', header: 'Name', cell: ({ name }) => <span className="font-medium">{name}</span> },
    { key: 'seats', header: 'Seats', align: 'right', cell: ({ seats }) => seats },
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
      cell: (table) => (
        <Button
          variant="ghost"
          className="h-11 px-3"
          aria-label={`Edit ${table.name}`}
          onClick={() => setDialog({ table })}
        >
          Edit
        </Button>
      ),
    },
  ]

  return (
    <>
      <BackLink to={PATHS.TABLES}>Tables</BackLink>
      <PageHeader
        title="Set up tables"
        actions={
          <Button className="h-11 px-5" onClick={() => setDialog({})}>
            <PlusIcon aria-hidden />
            Add table
          </Button>
        }
      />
      <DataTable
        columns={columns}
        query={tables}
        empty={<EmptyState title="No tables yet" description="Add each table in the restaurant." />}
      />
      {dialog && <TableFormDialog table={dialog.table} onClose={() => setDialog(null)} />}
    </>
  )
}
