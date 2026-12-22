import { useState } from 'react'
import { DownloadIcon, PrinterIcon } from 'lucide-react'
import { Navigate, useNavigate, useParams, useSearchParams } from 'react-router'
import { DateRangePicker } from '@/components/common/DateRangePicker'
import { ErrorState } from '@/components/common/ErrorState'
import { LoadingState } from '@/components/common/LoadingState'
import { PageHeader } from '@/components/common/PageHeader'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { ReportPrint } from '@/features/reports/components/ReportPrint'
import { ReportTable } from '@/features/reports/components/ReportTable'
import { useReport, useReportCsv } from '@/features/reports/hooks/useReports'
import { REPORTS } from '@/features/reports/lib/reportList'
import { useSettings } from '@/features/settings/hooks/useSettings'
import { downloadFile } from '@/lib/downloadFile'
import { formatDate, getBusinessToday } from '@/lib/formatDate'
import { showApiError } from '@/lib/formErrors'
import { cn } from '@/lib/utils'
import { PATHS } from '@/routes/paths'

// More rows make the screen slow. The CSV file has all of them.
const MAX_ROWS = 500

const REPORT_OPTIONS = REPORTS.map(({ name, label }) => ({ value: name, label }))
const GROUP_OPTIONS = [
  { value: 'day', label: 'By day' },
  { value: 'month', label: 'By month' },
]

function OptionSelect({ label, value, options, className, onChange }) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className={cn('bg-card data-[size=default]:h-11', className)} aria-label={label}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value} className="min-h-11">
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

const getPeriodText = (from, to) =>
  from === to ? formatDate(from) : `${formatDate(from)} to ${formatDate(to)}`

function Report({ definition, settings }) {
  const navigate = useNavigate()
  // Kept in the URL, so refresh and Back work, and the dates stay when another report is chosen.
  const [params, setParams] = useSearchParams()
  const [printedAt, setPrintedAt] = useState(null)
  const csv = useReportCsv()

  const { name, label, noDates } = definition
  const today = getBusinessToday(settings.dayStartHour)
  const from = params.get('from') ?? today
  const to = params.get('to') ?? today
  const byMonth = Boolean(definition.byMonth) && params.get('by') === 'month'
  const filters = noDates ? {} : { from, to, byMonth }
  const report = useReport(name, filters)

  const allRows = report.data?.rows ?? []
  const rows = allRows.slice(0, MAX_ROWS).map((row, index) => ({ ...row, id: index }))
  const note =
    allRows.length > MAX_ROWS
      ? `Showing the first ${MAX_ROWS} of ${allRows.length.toLocaleString('en-LK')} rows. Export to CSV to get all of them.`
      : null
  const period = noDates ? 'Stock now' : getPeriodText(from, to)
  const canExport = report.isSuccess && allRows.length > 0

  const setFilters = (values) =>
    setParams((current) => ({ ...Object.fromEntries(current), ...values }), { replace: true })

  const handleExport = async () => {
    try {
      const file = await csv.mutateAsync({ name, filters })
      downloadFile(file, noDates ? `${name}-${today}.csv` : `${name}-${from}-${to}.csv`)
    } catch (error) {
      showApiError(error)
    }
  }

  return (
    <>
      <PageHeader
        title="Reports"
        description={`${label}: ${period}`}
        actions={
          <div className="flex gap-3">
            <Button
              variant="outline"
              className="h-11 px-4"
              disabled={!canExport || printedAt !== null}
              onClick={() => setPrintedAt(new Date())}
            >
              <PrinterIcon aria-hidden />
              Print
            </Button>
            <Button
              variant="outline"
              className="h-11 px-4"
              disabled={!canExport || csv.isPending}
              onClick={handleExport}
            >
              <DownloadIcon aria-hidden />
              {csv.isPending ? 'Exporting…' : 'Export CSV'}
            </Button>
          </div>
        }
      />
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <OptionSelect
          label="Report"
          value={name}
          options={REPORT_OPTIONS}
          className="w-full sm:w-72"
          onChange={(value) => navigate({ pathname: PATHS.report(value), search: params.toString() })}
        />
        {definition.byMonth && (
          <OptionSelect
            label="Group by"
            value={byMonth ? 'month' : 'day'}
            options={GROUP_OPTIONS}
            className="w-32"
            onChange={(by) => setFilters({ by })}
          />
        )}
        {!noDates && <DateRangePicker from={from} to={to} today={today} onChange={setFilters} />}
      </div>

      {report.isPending && <LoadingState label="Loading report" />}
      {report.isError && (
        <div className="rounded-xl border bg-card">
          <ErrorState
            message={Object.values(report.error.fieldErrors ?? {})[0] ?? report.error.message}
            onRetry={report.refetch}
          />
        </div>
      )}
      {report.isSuccess && (
        <>
          {note && <p className="mb-3 text-sm text-muted-foreground">{note}</p>}
          <ReportTable
            report={report.data}
            rows={rows}
            emptyText={noDates ? 'Add ingredients to see the stock.' : 'Choose other dates to see more.'}
          />
        </>
      )}
      {printedAt && report.data && (
        <ReportPrint
          report={report.data}
          rows={rows}
          period={period}
          note={note}
          restaurantName={settings.restaurantName}
          printedAt={printedAt}
          onDone={() => setPrintedAt(null)}
        />
      )}
    </>
  )
}

export default function ReportPage() {
  const { name } = useParams()
  // The settings say when the business day starts.
  const settings = useSettings()
  const definition = REPORTS.find((report) => report.name === name)

  if (!definition) {
    return <Navigate to={PATHS.report(REPORTS[0].name)} replace />
  }
  if (settings.data) {
    return <Report definition={definition} settings={settings.data} />
  }
  return settings.isError ? (
    <ErrorState message={settings.error.message} onRetry={settings.refetch} />
  ) : (
    <LoadingState />
  )
}
