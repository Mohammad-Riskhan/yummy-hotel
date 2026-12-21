import { FormDialog } from '@/components/common/FormDialog'
import { MoneyField } from '@/components/form/MoneyField'
import { SelectField } from '@/components/form/SelectField'
import { TextField } from '@/components/form/TextField'
import { useTables } from '@/features/tables/hooks/useTables'
import { orderDetailsSchemas } from '../schemas/orderSchemas'

function TableSelect({ currentTableId }) {
  const { data: tables = [] } = useTables()
  const options = tables
    .filter((table) => table.id === currentTableId || (table.active && !table.openOrderId))
    .map((table) => ({ value: String(table.id), label: table.name }))
  return <SelectField name="tableId" label="Table" hint="Only free tables are listed." options={options} />
}

/** Details of a new or existing order. The fields depend on its type. */
export function OrderDetailsDialog({ type, order, usualDeliveryCharge = 0, title, description, submitLabel, onSubmit, onClose }) {
  const delivery = type === 'DELIVERY'

  const handleSubmit = ({ tableId, deliveryCharge, ...values }) =>
    onSubmit({
      ...values,
      tableId: tableId ? Number(tableId) : null,
      deliveryCharge: delivery ? Number(deliveryCharge) : null,
    })

  return (
    <FormDialog
      title={title}
      description={description}
      initialValues={{
        tableId: order?.tableId ? String(order.tableId) : '',
        customerName: order?.customerName ?? '',
        customerPhone: order?.customerPhone ?? '',
        customerAddress: order?.customerAddress ?? '',
        deliveryCharge: (order?.deliveryCharge ?? usualDeliveryCharge).toFixed(2),
      }}
      validationSchema={orderDetailsSchemas[type]}
      submitLabel={submitLabel}
      onSubmit={handleSubmit}
      onClose={onClose}
    >
      {type === 'DINE_IN' && <TableSelect currentTableId={order?.tableId} />}
      <TextField
        name="customerName"
        label={delivery ? 'Customer name' : 'Customer name (optional)'}
        autoComplete="off"
      />
      {type !== 'DINE_IN' && (
        <TextField
          name="customerPhone"
          label={delivery ? 'Phone' : 'Phone (optional)'}
          type="tel"
          autoComplete="off"
        />
      )}
      {delivery && (
        <>
          <TextField name="customerAddress" label="Address" autoComplete="off" />
          <MoneyField name="deliveryCharge" label="Delivery charge" />
        </>
      )}
    </FormDialog>
  )
}
