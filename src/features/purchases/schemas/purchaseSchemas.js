import * as Yup from 'yup'
import { getToday } from '@/lib/formatDate'
import { decimalRule, nameRule } from '@/lib/validation'

export const supplierSchema = Yup.object({
  name: nameRule,
  phone: Yup.string().trim().max(30, 'Use at most 30 characters.'),
})

export const purchaseSchema = Yup.object({
  supplierId: Yup.string().required('Select a supplier.'),
  purchaseDate: Yup.string()
    .required('Enter the date.')
    // Dates such as 2026-12-19 sort correctly as text.
    .test('not-future', 'The date cannot be in the future.', (date) => !date || date <= getToday()),
  invoiceNo: Yup.string().trim().max(50, 'Use at most 50 characters.'),
  lines: Yup.array().of(
    Yup.object({
      ingredientId: Yup.string().required('Select an ingredient.'),
      quantity: decimalRule('Enter the quantity.', 3).moreThan(0, 'Enter a quantity above 0.'),
      totalCost: decimalRule('Enter the cost.', 2).min(0, 'Use 0 or more.'),
    }),
  ),
})
