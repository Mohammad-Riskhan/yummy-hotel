import { Skeleton } from '@/components/ui/skeleton'
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { cn } from '@/lib/utils'
import { ErrorState } from './ErrorState'

const SKELETON_ROWS = [1, 2, 3, 4]

/**
 * List with loading, error and empty states.
 * `columns` is a list of { key, header, cell: (row) => node, align?: 'right' }.
 * `query` is a TanStack Query result whose data is a list of rows with an id.
 * `footer` is an optional list with one node per column, for totals.
 */
export function DataTable({ columns, query, empty, footer }) {
  if (query.isError) {
    return (
      <div className="rounded-xl border bg-card">
        <ErrorState message={query.error.message} onRetry={query.refetch} />
      </div>
    )
  }

  const alignment = (column) => cn('px-4', column.align === 'right' && 'text-right tabular-nums')

  return (
    <div className="overflow-hidden rounded-xl border bg-card" aria-busy={query.isPending}>
      <Table>
        <TableHeader className="bg-muted/60">
          <TableRow>
            {columns.map((column) => (
              <TableHead key={column.key} className={cn('h-11', alignment(column))}>
                {column.header}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {query.isPending
            ? SKELETON_ROWS.map((row) => (
                <TableRow key={row}>
                  {columns.map((column) => (
                    <TableCell key={column.key} className="p-4">
                      <Skeleton className="h-5 w-24" />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            : query.data.map((row) => (
                <TableRow key={row.id}>
                  {columns.map((column) => (
                    <TableCell key={column.key} className={cn('h-14', alignment(column))}>
                      {column.cell(row)}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
        </TableBody>
        {footer && (
          <TableFooter>
            <TableRow>
              {columns.map((column, index) => (
                <TableCell key={column.key} className={cn('h-12 font-semibold', alignment(column))}>
                  {footer[index]}
                </TableCell>
              ))}
            </TableRow>
          </TableFooter>
        )}
      </Table>
      {query.data?.length === 0 && empty}
    </div>
  )
}
