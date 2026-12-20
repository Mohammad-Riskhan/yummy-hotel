import { DataTable } from '@/components/common/DataTable'
import { EmptyState } from '@/components/common/EmptyState'
import { StatusBadge } from '@/components/common/StatusBadge'
import { formatCell, formatTotal, isRightAligned } from '../lib/formatCell'

const STATUS_TONES = { Out: 'danger', Low: 'warning', 'In stock': 'success' }

function Cell({ column, row }) {
  const text = formatCell(column, row)
  if (column.key === 'status') {
    return <StatusBadge tone={STATUS_TONES[text]}>{text}</StatusBadge>
  }
  // Long reasons wrap, so the other columns stay on the screen.
  return column.type === 'TEXT' && column.key !== 'orderNo' ? <span className="block max-w-60 whitespace-normal">{text}</span> : text
}

/** `rows` are the rows to show. The totals in `report` are for all of them. */
export function ReportTable({ report, rows, emptyText }) {
  const { columns, totals } = report
  const hasTotals = rows.length > 0 && Object.keys(totals).length > 0

  return (
    <DataTable
      columns={columns.map((column) => ({
        key: column.key,
        header: column.label,
        align: isRightAligned(column) ? 'right' : undefined,
        cell: (row) => <Cell column={column} row={row} />,
      }))}
      query={{ data: rows }}
      footer={
        hasTotals
          ? columns.map((column, index) => (index === 0 ? 'Total' : formatTotal(column, totals)))
          : undefined
      }
      empty={<EmptyState title="Nothing to show" description={emptyText} />}
    />
  )
}
