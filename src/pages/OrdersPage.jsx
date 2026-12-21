import { Link, useSearchParams } from 'react-router'
import { DataTable } from '@/components/common/DataTable'
import { EmptyState } from '@/components/common/EmptyState'
import { MoneyText } from '@/components/common/MoneyText'
import { PageHeader } from '@/components/common/PageHeader'
import { Pagination } from '@/components/common/Pagination'
import { SearchInput } from '@/components/common/SearchInput'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { OrderStatusBadge } from '@/features/orders/components/OrderStatusBadge'
import { useOrders } from '@/features/orders/hooks/useOrders'
import { getOrderTitle, ORDER_STATUSES, ORDER_TYPES } from '@/features/orders/lib/orderLabels'
import { useDebounce } from '@/hooks/useDebounce'
import { formatDateTime, getToday } from '@/lib/formatDate'
import { PATHS } from '@/routes/paths'

const ALL = 'ALL'

const columns = [
  {
    key: 'number',
    header: 'Order',
    cell: (order) => (
      <Link
        to={PATHS.order(order.id)}
        className="flex min-h-11 w-fit items-center rounded-lg font-medium text-primary outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        {order.orderNo}
      </Link>
    ),
  },
  { key: 'time', header: 'Time', cell: ({ createdAt }) => formatDateTime(createdAt) },
  { key: 'type', header: 'Type', cell: ({ type }) => ORDER_TYPES[type].label },
  { key: 'title', header: 'Table or customer', cell: (order) => getOrderTitle(order) },
  { key: 'user', header: 'Cashier', cell: ({ createdByName }) => createdByName },
  { key: 'status', header: 'Status', cell: ({ status }) => <OrderStatusBadge status={status} /> },
  { key: 'total', header: 'Total', align: 'right', cell: ({ total }) => <MoneyText amount={total} /> },
]

function FilterSelect({ label, value, allLabel, options, onChange }) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="w-40 bg-card data-[size=default]:h-11" aria-label={label}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value={ALL} className="min-h-11">
          {allLabel}
        </SelectItem>
        {Object.entries(options).map(([key, option]) => (
          <SelectItem key={key} value={key} className="min-h-11">
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

export default function OrdersPage() {
  // Kept in the URL, so refresh and Back work.
  const [params, setParams] = useSearchParams()
  const status = params.get('status') ?? 'OPEN'
  const type = params.get('type') ?? ALL
  const search = params.get('search') ?? ''
  const from = params.get('from') ?? ''
  const to = params.get('to') ?? ''
  const page = Number(params.get('page')) || 0

  const orders = useOrders({
    status: status === ALL ? undefined : status,
    type: type === ALL ? undefined : type,
    search: useDebounce(search) || undefined,
    from: from || undefined,
    to: to || undefined,
    page,
  })

  const setFilter = (name, value) =>
    setParams(
      (current) => {
        const next = new URLSearchParams(current)
        // Changing a filter goes back to the first page.
        next.delete('page')
        if (value) {
          next.set(name, value)
        } else {
          next.delete(name)
        }
        return next
      },
      { replace: true },
    )

  return (
    <>
      <PageHeader title="Orders" description="Find open and past orders." />
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <SearchInput
          label="Number, name or phone"
          value={search}
          onChange={(value) => setFilter('search', value)}
          className="w-60"
        />
        <FilterSelect
          label="Filter by status"
          value={status}
          allLabel="All statuses"
          options={ORDER_STATUSES}
          onChange={(value) => setFilter('status', value)}
        />
        <FilterSelect
          label="Filter by type"
          value={type}
          allLabel="All types"
          options={ORDER_TYPES}
          onChange={(value) => setFilter('type', value === ALL ? '' : value)}
        />
        <label className="flex items-center gap-2 text-sm">
          From
          <Input
            type="date"
            className="h-11 w-40 bg-card"
            value={from}
            max={to || getToday()}
            onChange={(event) => setFilter('from', event.target.value)}
          />
        </label>
        <label className="flex items-center gap-2 text-sm">
          To
          <Input
            type="date"
            className="h-11 w-40 bg-card"
            value={to}
            min={from || undefined}
            max={getToday()}
            onChange={(event) => setFilter('to', event.target.value)}
          />
        </label>
      </div>
      <DataTable
        columns={columns}
        query={{ ...orders, data: orders.data?.items }}
        empty={<EmptyState title="No orders found" description="Change the filters to see other orders." />}
      />
      <Pagination
        page={page}
        hasMore={orders.data?.hasMore}
        onChange={(nextPage) => setFilter('page', nextPage > 0 ? String(nextPage) : '')}
      />
    </>
  )
}
