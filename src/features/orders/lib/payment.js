// Whole cents avoid rounding errors such as 0.1 + 0.2.
const toCents = (amount) => Math.round(Number(amount) * 100)

const isMoney = (text) => /^\d{1,8}(\.\d{1,2})?$/.test(text)

const sumCents = (amounts) => amounts.reduce((sum, amount) => sum + (toCents(amount) || 0), 0)

/** The amount of every part. The user types all but the last, which covers the rest of the bill. */
export const getPartAmounts = (parts, total) => {
  const typed = parts.slice(0, -1).map(({ amount }) => Number(amount) || 0)
  return [...typed, (toCents(total) - sumCents(typed)) / 100]
}

/** What must be paid in cash, or null when no part is cash. */
export const getCashDue = (parts, total) => {
  const index = parts.findIndex(({ method }) => method === 'CASH')
  return index < 0 ? null : getPartAmounts(parts, total)[index]
}

export const getChange = (cashReceived, cashDue) => (toCents(cashReceived) - toCents(cashDue)) / 100

/** Likely amounts that a customer hands over: 2337 → [2400, 2500, 3000] */
export const getCashSuggestions = (due) =>
  [...new Set([100, 500, 1000, 5000].map((note) => Math.ceil(due / note) * note))]
    .filter((amount) => amount > due)
    .slice(0, 3)

export const validatePayment = ({ parts, cashReceived }, total) => {
  const errors = {}
  const amounts = getPartAmounts(parts, total)
  const partErrors = parts.map(({ method, amount, referenceNo }, index) => {
    const last = index === parts.length - 1
    const error = {}
    if (!last && (!isMoney(amount.trim()) || Number(amount) <= 0)) {
      error.amount = 'Enter an amount above 0.'
    } else if (!last && amounts.at(-1) <= 0) {
      error.amount = 'This must be less than the bill.'
    }
    if (method !== 'CASH' && !referenceNo.trim()) {
      error.referenceNo = 'Enter the reference number.'
    }
    return error
  })
  if (partErrors.some((error) => Object.keys(error).length > 0)) {
    errors.parts = partErrors
  }
  const cashDue = getCashDue(parts, total)
  if (cashDue !== null) {
    if (!isMoney(cashReceived.trim())) {
      errors.cashReceived = 'Enter the cash received.'
    } else if (getChange(cashReceived, cashDue) < 0) {
      errors.cashReceived = 'This is not enough.'
    }
  }
  return errors
}

/** The `payments` list for the API. A free order has none. */
export const toPayments = ({ parts, cashReceived }, total) => {
  if (total === 0) {
    return []
  }
  const amounts = getPartAmounts(parts, total)
  return parts.map(({ method, referenceNo }, index) => ({
    method,
    amount: amounts[index],
    ...(method === 'CASH'
      ? { cashReceived: Number(cashReceived) }
      : { referenceNo: referenceNo.trim() }),
  }))
}
