// The restaurant's own calendar day, whatever the time zone of the PC.
const timeZone = 'Asia/Colombo'

const dateFormatter = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeZone: 'UTC' })
const dateTimeFormatter = new Intl.DateTimeFormat('en-GB', {
  dateStyle: 'medium',
  timeStyle: 'short',
  timeZone,
})

const timeFormatter = new Intl.DateTimeFormat('en-GB', { timeStyle: 'short', timeZone })

/** Today as "2026-12-19", for date inputs and the API. */
export const getToday = () => new Intl.DateTimeFormat('en-CA', { timeZone }).format(new Date())

/** A plain date: "2026-12-19" → "19 Dec 2026" */
export const formatDate = (date) => dateFormatter.format(new Date(date))

/** A moment: "2026-12-19T08:30:00Z" → "19 Dec 2026, 14:00" */
export const formatDateTime = (instant) => dateTimeFormatter.format(new Date(instant))

/** A moment: "2026-12-19T08:30:00Z" → "14:00" */
export const formatTime = (instant) => timeFormatter.format(new Date(instant))
