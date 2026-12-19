import { BikeIcon, ShoppingBagIcon, UtensilsIcon } from 'lucide-react'

export const ORDER_TYPES = {
  DINE_IN: { label: 'Dine-in', icon: UtensilsIcon },
  TAKEAWAY: { label: 'Takeaway', icon: ShoppingBagIcon },
  DELIVERY: { label: 'Delivery', icon: BikeIcon },
}

export const ORDER_STATUSES = {
  OPEN: { label: 'Open', tone: 'warning' },
  PAID: { label: 'Paid', tone: 'success' },
  CANCELLED: { label: 'Cancelled', tone: 'neutral' },
  REFUNDED: { label: 'Refunded', tone: 'danger' },
}

/** `next` is the usual next step, with the text for its button. */
export const DELIVERY_STATUSES = {
  PENDING: { label: 'Not sent out', tone: 'warning', next: { status: 'OUT_FOR_DELIVERY', label: 'Send out' } },
  OUT_FOR_DELIVERY: {
    label: 'Out for delivery',
    tone: 'warning',
    next: { status: 'DELIVERED', label: 'Mark delivered' },
  },
  DELIVERED: { label: 'Delivered', tone: 'success' },
}

/** "Discount 5%" or "Discount" */
export const getDiscountLabel = ({ type, value }) => (type === 'PERCENT' ? `Discount ${value}%` : 'Discount')

/** "Table 4", "Takeaway, Nimal" or "Delivery, Ali" */
export const getOrderTitle = ({ type, tableName, customerName }) =>
  [tableName ?? ORDER_TYPES[type].label, customerName].filter(Boolean).join(', ')
