import * as Yup from 'yup'
import { decimalRule, nameRule } from '@/lib/validation'

export const ingredientSchema = Yup.object({
  name: nameRule,
  unit: Yup.string().required('Select a unit.'),
  reorderLevel: decimalRule('Enter the reorder level, or 0.', 3).min(0, 'Use 0 or more.'),
  cost: decimalRule('Enter the cost, or 0 if you do not know it yet.', 3).min(0, 'Use 0 or more.'),
})
