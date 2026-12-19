import * as Yup from 'yup'

export const nameRule = Yup.string()
  .trim()
  .max(100, 'Use at most 100 characters.')
  .required('Enter a name.')

/** A typed number, e.g. "1200.50". Use .moreThan() or .min() for limits. */
export const decimalRule = (requiredMessage, places) =>
  Yup.number()
    .typeError('Enter a number without commas or letters.')
    .required(requiredMessage)
    .max(99_999_999, 'This number is too large.')
    .test('places', `Use at most ${places} decimal places.`, (value, { originalValue }) => {
      const decimals = String(originalValue ?? '').split('.')[1] ?? ''
      return decimals.length <= places
    })
