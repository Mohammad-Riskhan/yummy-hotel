import * as Yup from 'yup'
import { nameRule } from '@/lib/validation'

export const tableSchema = Yup.object({
  name: nameRule.max(50, 'Use at most 50 characters.'),
  seats: Yup.number()
    .typeError('Enter a whole number.')
    .integer('Enter a whole number.')
    .min(1, 'Use 1 or more.')
    .max(99, 'Use at most 99.')
    .required('Enter the number of seats.'),
})
