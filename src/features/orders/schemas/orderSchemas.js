import * as Yup from 'yup'
import { decimalRule } from '@/lib/validation'

const text = (max) => Yup.string().trim().max(max, `Use at most ${max} characters.`)

export const orderDetailsSchemas = {
  DINE_IN: Yup.object({ tableId: Yup.string().required('Select a table.'), customerName: text(100) }),
  TAKEAWAY: Yup.object({ customerName: text(100), customerPhone: text(30) }),
  DELIVERY: Yup.object({
    customerName: text(100).required("Enter the customer's name."),
    customerPhone: text(30).required("Enter the customer's phone number."),
    customerAddress: text(255).required('Enter the delivery address.'),
    deliveryCharge: decimalRule('Enter the delivery charge, or 0.', 2).min(0, 'Use 0 or more.'),
  }),
}

export const lineSchema = Yup.object({
  quantity: Yup.number()
    .typeError('Enter a whole number.')
    .integer('Enter a whole number.')
    .min(1, 'Use 1 or more.')
    .max(999, 'Use at most 999.')
    .required('Enter the quantity.'),
  note: text(255),
})

const reason = text(255).required('Enter a reason.')

export const discountSchema = Yup.object({
  type: Yup.string().required(),
  value: decimalRule('Enter the discount.', 2)
    .moreThan(0, 'Use more than 0.')
    .when('type', { is: 'PERCENT', then: (rule) => rule.max(100, 'Use at most 100.') }),
  reason,
})

export const refundSchema = Yup.object({
  reason,
  method: Yup.string().required('Select how the money is returned.'),
})

export const cancelUnsentSchema = Yup.object({ reason })

export const removeSentSchema = Yup.object({
  reason,
  prepared: Yup.string().required('Select whether the food was already made.'),
})
