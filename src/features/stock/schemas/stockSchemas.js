import * as Yup from 'yup'
import { decimalRule } from '@/lib/validation'

const reason = Yup.string().trim().max(255, 'Use at most 255 characters.').required('Enter a reason.')

export const wastageSchema = Yup.object({
  quantity: decimalRule('Enter the quantity.', 3).moreThan(0, 'Enter a quantity above 0.'),
  reason,
})

export const adjustmentSchema = Yup.object({
  countedQuantity: decimalRule('Enter the quantity you counted.', 3).min(0, 'Use 0 or more.'),
  reason,
})
