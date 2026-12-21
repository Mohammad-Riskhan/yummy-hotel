import { formatMoney } from './formatMoney'

// The backend stores g, ml and pieces. People may enter kg and litres.
// `options` are the units a person can type in: BASE, or LARGE for kg and litres.
// Cost is always shown per `costUnit`.
const UNITS = {
  G: {
    label: 'Weight (g, kg)',
    options: [
      { value: 'BASE', label: 'g', factor: 1 },
      { value: 'LARGE', label: 'kg', factor: 1000 },
    ],
    costUnit: { label: 'kg', factor: 1000 },
  },
  ML: {
    label: 'Volume (ml, L)',
    options: [
      { value: 'BASE', label: 'ml', factor: 1 },
      { value: 'LARGE', label: 'L', factor: 1000 },
    ],
    costUnit: { label: 'L', factor: 1000 },
  },
  PCS: {
    label: 'Pieces',
    options: [{ value: 'BASE', label: 'pcs', factor: 1 }],
    costUnit: { label: 'piece', factor: 1 },
  },
}

export const UNIT_OPTIONS = Object.entries(UNITS).map(([value, { label }]) => ({ value, label }))

/** Units a person can type in for a base unit (G, ML or PCS). */
export const getInputUnits = (unit) => UNITS[unit].options

/** Falls back to the base unit, because pieces have no larger unit. */
export const findInputUnit = (unit, inputUnit) =>
  UNITS[unit].options.find((option) => option.value === inputUnit) ?? UNITS[unit].options[0]

// Rounding removes floating point noise such as 0.1 × 3 = 0.30000000000000004.
const round = (value, places) => Number(value.toFixed(places))

/** ('1.5', 'G', 'LARGE') → 1500 */
export const toBaseQuantity = (value, unit, inputUnit) =>
  round(Number(value) * findInputUnit(unit, inputUnit).factor, 3)

/** (1500, 'G') → { value: '1.5', inputUnit: 'LARGE' } */
export const toInputQuantity = (quantity, unit) => {
  const { options } = UNITS[unit]
  const option = Math.abs(quantity) >= 1000 ? options.at(-1) : options[0]
  return { value: String(round(quantity / option.factor, 6)), inputUnit: option.value }
}

/** (1500, 'G') → "1.5 kg" */
export const formatQuantity = (quantity, unit) => {
  const { value, inputUnit } = toInputQuantity(quantity, unit)
  return `${Number(value).toLocaleString('en-LK', { maximumFractionDigits: 3 })} ${findInputUnit(unit, inputUnit).label}`
}

export const getCostUnitLabel = (unit) => UNITS[unit].costUnit.label

/** Cost per kg, litre or piece → cost per g, ml or piece */
export const toBaseCost = (cost, unit) => round(Number(cost) / UNITS[unit].costUnit.factor, 6)

export const toInputCost = (baseCost, unit) => String(round(baseCost * UNITS[unit].costUnit.factor, 3))

/** (0.22, 'G') → "Rs. 220.00 / kg" */
export const formatUnitCost = (baseCost, unit) =>
  `${formatMoney(baseCost * UNITS[unit].costUnit.factor)} / ${getCostUnitLabel(unit)}`
