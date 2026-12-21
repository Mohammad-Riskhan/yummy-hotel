const formatter = new Intl.NumberFormat('en-LK', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

/** 2337 → "Rs. 2,337.00" */
export const formatMoney = (amount) =>
  amount < 0 ? `−Rs. ${formatter.format(-amount)}` : `Rs. ${formatter.format(amount)}`
