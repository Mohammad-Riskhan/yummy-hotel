/** Names are the addresses in the API. `byMonth` reports can be grouped by day or month. */
export const REPORTS = [
  { name: 'sales', label: 'Sales summary', byMonth: true },
  { name: 'profit', label: 'Profit', byMonth: true },
  { name: 'items', label: 'Sales by item' },
  { name: 'categories', label: 'Sales by category' },
  { name: 'order-types', label: 'Sales by order type' },
  { name: 'payments', label: 'Payments' },
  { name: 'discounts', label: 'Discounts' },
  { name: 'removals', label: 'Cancelled, voided and refunded' },
  { name: 'stock', label: 'Current stock', noDates: true },
  { name: 'stock-movements', label: 'Stock movements' },
  { name: 'purchases', label: 'Purchases' },
]
