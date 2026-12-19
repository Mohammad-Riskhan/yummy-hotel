import * as Yup from 'yup'
import { decimalRule, nameRule } from '@/lib/validation'

const text = (max) => Yup.string().trim().max(max, `Use at most ${max} characters.`)

export const settingsSchema = Yup.object({
  restaurantName: nameRule,
  address: text(255),
  phone: text(50),
  billFooter: text(255),
  cashierDiscountLimit: decimalRule('Enter the limit, or 0.', 2)
    .min(0, 'Use 0 or more.')
    .max(100, 'Use at most 100.'),
  deliveryCharge: decimalRule('Enter the delivery charge, or 0.', 2)
    .min(0, 'Use 0 or more.')
    .max(999_999, 'This number is too large.'),
})
