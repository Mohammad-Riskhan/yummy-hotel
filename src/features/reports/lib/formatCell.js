import { formatDate, formatDateTime, formatMonth } from '@/lib/formatDate'
import { formatMoney } from '@/lib/formatMoney'
import { formatQuantity, formatUnitCost } from '@/lib/units'

const FORMATS = {
  TEXT: (value) => value,
  // "2026-12" or "2026-12-19"
  PERIOD: (value) => (value.length === 7 ? formatMonth(value) : formatDate(value)),
  DATETIME: formatDateTime,
  NUMBER: (value) => value.toLocaleString('en-LK'),
  MONEY: formatMoney,
  PERCENT: (value) => `${value.toFixed(2)}%`,
  QUANTITY: formatQuantity,
  UNIT_COST: formatUnitCost,
}

const LEFT = ['TEXT', 'PERIOD', 'DATETIME']

export const isRightAligned = (column) => !LEFT.includes(column.type)

/** Text of one value in a report row. Shows "–" when there is none. */
export const formatCell = (column, row) => {
  const value = row[column.key]
  return value == null ? '–' : FORMATS[column.type](value, row.unit)
}

/** Text of one cell in the Total row. Columns without a total stay empty. */
export const formatTotal = (column, totals) => (column.key in totals ? formatCell(column, totals) : '')
