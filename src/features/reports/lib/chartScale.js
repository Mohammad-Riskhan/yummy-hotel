const TARGET_TICKS = 4

/** Round axis values that cover every value and zero: [1200, 3400] → 0, 1000, 2000, 3000, 4000 */
export const getScale = (values) => {
  const highest = Math.max(...values, 0)
  const lowest = Math.min(...values, 0)
  const roughStep = (highest - lowest || 1000) / TARGET_TICKS
  const power = 10 ** Math.floor(Math.log10(roughStep))
  const step = [1, 2, 5, 10].find((factor) => factor * power >= roughStep) * power
  const first = Math.floor(lowest / step)
  const last = Math.max(Math.ceil(highest / step), first + 1)
  const ticks = Array.from({ length: last - first + 1 }, (_, index) => (first + index) * step)
  return { ticks, min: ticks[0], max: ticks.at(-1) }
}
