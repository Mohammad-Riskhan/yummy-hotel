import { Link } from 'react-router'
import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { PageHeader } from '@/components/common/PageHeader'
import { StatCard } from '@/components/common/StatCard'
import { Button } from '@/components/ui/button'
import { Card, CardAction, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { SalesChart } from '@/features/reports/components/SalesChart'
import { TopItems } from '@/features/reports/components/TopItems'
import { useDashboard, useReport } from '@/features/reports/hooks/useReports'
import { useLowStock } from '@/features/stock/hooks/useStock'
import { addDays, formatDate } from '@/lib/formatDate'
import { formatMoney } from '@/lib/formatMoney'
import { PATHS } from '@/routes/paths'

const CHART_DAYS = 7

/** Undefined while loading, so StatCard shows its skeleton. */
const showMoney = (amount) => {
  if (amount === undefined) {
    return undefined
  }
  return amount === null ? '–' : formatMoney(amount)
}

export default function DashboardPage() {
  const dashboard = useDashboard()
  const lowStock = useLowStock()
  const today = dashboard.data?.date
  const from = today && addDays(today, 1 - CHART_DAYS)
  const sales = useReport('sales', { from, to: today }, { enabled: Boolean(today), refetchInterval: 60_000 })

  if (dashboard.isError && !dashboard.data) {
    return <ErrorState message={dashboard.error.message} onRetry={dashboard.refetch} />
  }

  const { orders, netSales, averageBill, grossProfit, topItems } = dashboard.data ?? {}
  // Days without sales are not in the report.
  const salesByDate = new Map(sales.data?.rows.map((row) => [row.period, row.netSales]))
  const days =
    sales.data &&
    Array.from({ length: CHART_DAYS }, (_, index) => {
      const date = addDays(from, index)
      return { date, netSales: salesByDate.get(date) ?? 0 }
    })

  return (
    <>
      <PageHeader title="Dashboard" description={today ? `Today, ${formatDate(today)}` : 'Today'} />
      {/* On a phone net sales gets a full row, so five cards fill the grid evenly. */}
      <div className="mb-4 grid grid-cols-2 gap-3 *:first:col-span-2 sm:grid-cols-3 sm:gap-4 sm:*:first:col-span-1 xl:grid-cols-5">
        <StatCard label="Net sales" value={showMoney(netSales)} note="After refunds" />
        <StatCard label="Paid orders" value={orders?.toLocaleString('en-LK')} />
        <StatCard label="Average bill" value={showMoney(averageBill)} />
        <StatCard label="Gross profit" value={showMoney(grossProfit)} note="After ingredients, wastage" />
        <Link
          to={PATHS.LOW_STOCK}
          className="rounded-xl outline-none hover:opacity-80 focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <StatCard
            label="Low or out of stock"
            value={lowStock.isError ? '–' : lowStock.data?.length}
            note="See ingredients"
          />
        </Link>
      </div>
      <div className="grid items-start gap-4 lg:grid-cols-[3fr_2fr]">
        <Card className="overflow-visible">
          <CardHeader>
            <CardTitle>Net sales, last {CHART_DAYS} days (Rs.)</CardTitle>
            {today && (
              <CardAction>
                <Button asChild variant="ghost" className="-my-2 h-11 px-3">
                  <Link to={`${PATHS.report('sales')}?from=${from}&to=${today}`}>See the report</Link>
                </Button>
              </CardAction>
            )}
          </CardHeader>
          <CardContent>
            {days && <SalesChart days={days} />}
            {!days && sales.isError && (
              <ErrorState message={sales.error.message} onRetry={sales.refetch} />
            )}
            {!days && !sales.isError && <Skeleton className="h-58 w-full" />}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Top 5 items today</CardTitle>
          </CardHeader>
          <CardContent>
            {!topItems && <Skeleton className="h-58 w-full" />}
            {topItems?.length > 0 && <TopItems items={topItems} />}
            {topItems?.length === 0 && (
              <EmptyState title="No sales yet today" description="Items appear here after the first payment." />
            )}
          </CardContent>
        </Card>
      </div>
    </>
  )
}
