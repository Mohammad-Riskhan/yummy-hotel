// The restaurant's own calendar day, whatever the time zone of the PC.
const timeZone = 'Asia/Colombo'

const dateFormatter = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeZone: 'UTC' })
const dateTimeFormatter = new Intl.DateTimeFormat('en-GB', {
  dateStyle: 'medium',
  timeStyle: 'short',
  timeZone,
})

const monthFormatter = new Intl.DateTimeFormat('en-GB', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})
const weekdayFormatter = new Intl.DateTimeFormat('en-GB', { weekday: 'short', timeZone: 'UTC' })
const dayFormatter = new Intl.DateTimeFormat('en-CA', { timeZone })

const timeFormatter = new Intl.DateTimeFormat('en-GB', { timeStyle: 'short', timeZone })

/** Today as "2026-12-19", for date inputs and the API. */
export const getToday = () => dayFormatter.format(new Date())

/** The day that sales count for now. Before `dayStartHour`, this is still the day before. */
export const getBusinessToday = (dayStartHour) =>
  dayFormatter.format(new Date(Date.now() - dayStartHour * 3_600_000))

/** ("2026-12-19", -1) → "2026-12-18" */
export const addDays = (date, days) => {
  const result = new Date(date)
  result.setUTCDate(result.getUTCDate() + days)
  return result.toISOString().slice(0, 10)
}

/** The Monday of the week */
export const startOfWeek = (date) => addDays(date, -((new Date(date).getUTCDay() + 6) % 7))

export const startOfMonth = (date) => `${date.slice(0, 7)}-01`

/** "2026-12" → "Dec 2026" */
export const formatMonth = (month) => monthFormatter.format(new Date(month))

/** "2026-12-19" → "Sat" */
export const formatWeekday = (date) => weekdayFormatter.format(new Date(date))

/** A plain date: "2026-12-19" → "19 Dec 2026" */
export const formatDate = (date) => dateFormatter.format(new Date(date))

/** A moment: "2026-12-19T08:30:00Z" → "19 Dec 2026, 14:00" */
export const formatDateTime = (instant) => dateTimeFormatter.format(new Date(instant))

/** A moment: "2026-12-19T08:30:00Z" → "14:00" */
export const formatTime = (instant) => timeFormatter.format(new Date(instant))
