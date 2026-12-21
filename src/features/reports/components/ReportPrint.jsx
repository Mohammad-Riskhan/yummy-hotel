import { PrintArea } from '@/components/common/PrintArea'
import { formatDateTime } from '@/lib/formatDate'
import { cn } from '@/lib/utils'
import { formatCell, formatTotal, isRightAligned } from '../lib/formatCell'

/** Prints a report on A4 paper. Mount it to print. `printedAt` is a Date. */
export function ReportPrint({ report, rows, period, note, restaurantName, printedAt, onDone }) {
  const { title, columns, totals } = report
  const cellClass = (column) => cn('px-1.5 py-1 align-top', isRightAligned(column) && 'text-right tabular-nums')

  return (
    <PrintArea onDone={onDone}>
      <div className="p-[7mm] text-[9pt]">
        <p>{restaurantName}</p>
        <h1 className="text-[14pt] font-semibold">{title}</h1>
        <p className="mb-3">
          {period}. Printed {formatDateTime(printedAt)}.
        </p>
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-black text-left">
              {columns.map((column) => (
                <th key={column.key} className={cellClass(column)}>
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} className="break-inside-avoid border-b">
                {columns.map((column) => (
                  <td key={column.key} className={cellClass(column)}>
                    {formatCell(column, row)}
                  </td>
                ))}
              </tr>
            ))}
            {/* Not a tfoot, because that is repeated on every page. */}
            {Object.keys(totals).length > 0 && (
              <tr className="border-t border-black font-semibold">
                {columns.map((column, index) => (
                  <td key={column.key} className={cellClass(column)}>
                    {index === 0 ? 'Total' : formatTotal(column, totals)}
                  </td>
                ))}
              </tr>
            )}
          </tbody>
        </table>
        {note && <p className="mt-3">{note}</p>}
      </div>
    </PrintArea>
  )
}
