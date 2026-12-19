import { formatDateTime } from '@/lib/formatDate'
import { ORDER_TYPES } from '../lib/orderLabels'

/** Paper for the kitchen, without prices. Use inside PrintArea. */
export function KitchenTicket({ order, lines, copy }) {
  return (
    <>
      <p className="text-center text-sm font-semibold">KITCHEN{copy && ' (COPY)'}</p>
      <p className="my-1 text-center text-2xl font-bold">{order.tableName ?? ORDER_TYPES[order.type].label}</p>
      <p className="text-sm">Order {order.orderNo}</p>
      <p className="text-sm">{formatDateTime(lines[0].sentAt)}</p>
      <p className="text-sm">Cashier: {order.createdByName}</p>
      <ul className="mt-2 border-y border-dashed border-black py-1">
        {lines.map((line) => (
          <li key={line.id} className="flex gap-2 py-1 text-base font-semibold">
            <span className="w-8 shrink-0 text-right">{line.quantity} ×</span>
            <span>
              {line.itemName}
              {line.note && <span className="block text-sm">** {line.note} **</span>}
            </span>
          </li>
        ))}
      </ul>
    </>
  )
}
