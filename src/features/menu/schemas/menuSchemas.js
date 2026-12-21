import * as Yup from 'yup'
import { decimalRule, nameRule } from '@/lib/validation'

export const categorySchema = Yup.object({
  name: nameRule,
  sortOrder: Yup.number()
    .typeError('Enter a whole number.')
    .integer('Enter a whole number.')
    .min(0, 'Use 0 or more.')
    .max(9999, 'Use at most 9999.')
    .required('Enter the display order.'),
})

export const menuItemSchema = Yup.object({
  name: nameRule,
  categoryId: Yup.string().required('Select a category.'),
  price: decimalRule('Enter the price.', 2).moreThan(0, 'Enter a price above 0.'),
})

export const recipeSchema = Yup.object({
  lines: Yup.array().of(
    Yup.object({
      ingredientId: Yup.string().required('Select an ingredient.'),
      quantity: decimalRule('Enter the quantity.', 3).moreThan(0, 'Enter a quantity above 0.'),
    }),
  ),
})
