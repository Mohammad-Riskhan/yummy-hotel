import { useState } from 'react'
import { useNavigate } from 'react-router'
import { PageHeader } from '@/components/common/PageHeader'
import { Button } from '@/components/ui/button'
import { OpenOrderList } from '@/features/orders/components/OpenOrderList'
import { OrderDetailsDialog } from '@/features/orders/components/OrderDetailsDialog'
import { TableGrid } from '@/features/orders/components/TableGrid'
import { useCreateOrder } from '@/features/orders/hooks/useOrders'
import { ORDER_TYPES } from '@/features/orders/lib/orderLabels'
import { useSettings } from '@/features/settings/hooks/useSettings'
import { showApiError } from '@/lib/formErrors'
import { PATHS } from '@/routes/paths'

export default function NewOrderPage() {
  const createOrder = useCreateOrder()
  const navigate = useNavigate()
  const settings = useSettings()
  const [enteringDelivery, setEnteringDelivery] = useState(false)

  const startOrder = async (values) => {
    const order = await createOrder.mutateAsync(values)
    navigate(PATHS.posOrder(order.id))
  }

  const { icon: TakeawayIcon } = ORDER_TYPES.TAKEAWAY
  const { icon: DeliveryIcon } = ORDER_TYPES.DELIVERY

  return (
    <>
      <PageHeader
        title="New order"
        description="Choose a table, or start a takeaway or delivery."
        actions={
          <div className="flex gap-3">
            <Button
              className="h-14 px-6 text-base"
              disabled={createOrder.isPending}
              onClick={() => startOrder({ type: 'TAKEAWAY' }).catch(showApiError)}
            >
              <TakeawayIcon className="size-5" aria-hidden />
              Takeaway
            </Button>
            <Button
              className="h-14 px-6 text-base"
              disabled={settings.isPending}
              onClick={() => setEnteringDelivery(true)}
            >
              <DeliveryIcon className="size-5" aria-hidden />
              Delivery
            </Button>
          </div>
        }
      />
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <section aria-labelledby="tables-heading">
          <h2 id="tables-heading" className="mb-3 font-semibold">
            Tables
          </h2>
          <TableGrid />
        </section>
        <section aria-labelledby="open-heading">
          <h2 id="open-heading" className="mb-3 font-semibold">
            Open takeaway and delivery
          </h2>
          <div className="overflow-hidden rounded-xl border bg-card">
            <OpenOrderList />
          </div>
        </section>
      </div>
      {enteringDelivery && (
        <OrderDetailsDialog
          type="DELIVERY"
          usualDeliveryCharge={settings.data?.deliveryCharge}
          title="New delivery"
          description="Where should the food go?"
          submitLabel="Start order"
          onSubmit={(values) => startOrder({ type: 'DELIVERY', ...values })}
          onClose={() => setEnteringDelivery(false)}
        />
      )}
    </>
  )
}
