import { toast } from 'sonner'
import { FormDialog } from '@/components/common/FormDialog'
import { SwitchField } from '@/components/form/SwitchField'
import { TextField } from '@/components/form/TextField'
import { useCreateTable, useUpdateTable } from '../hooks/useTables'
import { tableSchema } from '../schemas/tableSchemas'

/** Adds a table, or edits one when `table` is given. */
export function TableFormDialog({ table, onClose }) {
  const createTable = useCreateTable()
  const updateTable = useUpdateTable()

  const handleSubmit = async (values) => {
    const request = { ...values, seats: Number(values.seats) }
    if (table) {
      await updateTable.mutateAsync({ id: table.id, ...request })
      toast.success('Table saved.')
    } else {
      await createTable.mutateAsync(request)
      toast.success('Table added.')
    }
  }

  return (
    <FormDialog
      title={table ? `Edit ${table.name}` : 'Add table'}
      description="Cashiers choose a table for each dine-in order."
      initialValues={{
        name: table?.name ?? '',
        seats: String(table?.seats ?? 4),
        active: table?.active ?? true,
      }}
      validationSchema={tableSchema}
      submitLabel={table ? 'Save' : 'Add table'}
      onSubmit={handleSubmit}
      onClose={onClose}
    >
      <TextField name="name" label="Name" hint="For example: Table 1 or Garden 2." autoComplete="off" />
      <TextField name="seats" label="Seats" inputMode="numeric" autoComplete="off" />
      {table && <SwitchField name="active" label="Active" hint="Inactive tables cannot be chosen." />}
    </FormDialog>
  )
}
