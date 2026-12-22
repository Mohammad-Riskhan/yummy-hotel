import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { addDays, startOfMonth, startOfWeek } from '@/lib/formatDate'

const FIRST_DATE = '2020-01-01'

/** Keeps what is being typed, and reports only complete dates. */
function DateInput({ label, value, max, onChange }) {
  const [draft, setDraft] = useState(value)
  const [shownValue, setShownValue] = useState(value)
  if (value !== shownValue) {
    setShownValue(value)
    setDraft(value)
  }

  return (
    <label className="flex items-center gap-2 text-sm">
      {label}
      <Input
        type="date"
        className="h-11 w-40 bg-card"
        value={draft}
        min={FIRST_DATE}
        max={max}
        onChange={({ target }) => {
          setDraft(target.value)
          if (target.value && target.validity.valid) {
            onChange(target.value)
          }
        }}
        onBlur={() => setDraft(value)}
      />
    </label>
  )
}

/** Dates are "2026-12-19". `today` is the business day, which can differ from the calendar after midnight. */
export function DateRangePicker({ from, to, today, onChange }) {
  const yesterday = addDays(today, -1)
  const shortcuts = [
    { label: 'Today', from: today, to: today },
    { label: 'Yesterday', from: yesterday, to: yesterday },
    { label: 'This week', from: startOfWeek(today), to: today },
    { label: 'This month', from: startOfMonth(today), to: today },
  ]

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div role="group" aria-label="Dates" className="flex flex-wrap gap-1">
        {shortcuts.map((shortcut) => {
          const active = shortcut.from === from && shortcut.to === to
          return (
            <Button
              key={shortcut.label}
              variant={active ? 'default' : 'outline'}
              aria-pressed={active}
              className="h-11 px-3"
              onClick={() => onChange({ from: shortcut.from, to: shortcut.to })}
            >
              {shortcut.label}
            </Button>
          )
        })}
      </div>
      <DateInput
        label="From"
        value={from}
        max={today}
        onChange={(date) => onChange({ from: date, to: date > to ? date : to })}
      />
      <DateInput
        label="To"
        value={to}
        max={today}
        onChange={(date) => onChange({ from: date < from ? date : from, to: date })}
      />
    </div>
  )
}
