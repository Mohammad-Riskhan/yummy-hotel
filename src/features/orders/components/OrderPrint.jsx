import { PrintArea } from '@/components/common/PrintArea'
import { useSettings } from '@/features/settings/hooks/useSettings'
import { Bill } from './Bill'
import { KitchenTicket } from './KitchenTicket'

// The part of each paper roll that printers can print on.
const PRINT_WIDTHS = { 80: '72mm', 58: '48mm' }

/**
 * Prints a kitchen ticket, a bill, or both on separate pieces of paper.
 * `job` is { order, ticketLines?, bill?, copy? }, or null when nothing is printing.
 */
export function OrderPrint({ job, onDone }) {
  const { data: settings } = useSettings()
  if (!job || !settings) {
    return null
  }
  const { order, ticketLines = [], bill, copy } = job
  return (
    <PrintArea width={PRINT_WIDTHS[settings.paperWidth]} onDone={onDone}>
      {ticketLines.length > 0 && (
        <div className={bill ? 'break-after-page' : undefined}>
          <KitchenTicket order={order} lines={ticketLines} copy={copy} />
        </div>
      )}
      {bill && <Bill order={order} settings={settings} copy={copy} />}
    </PrintArea>
  )
}
