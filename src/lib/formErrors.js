import { setIn } from 'formik'
import { toast } from 'sonner'

/** Shows backend errors under their fields, or as a toast when there is no matching field. */
export const showApiError = (error, formik) => {
  const fields = Object.entries(error.fieldErrors ?? {})
  if (formik && fields.length > 0) {
    // setIn turns names such as "lines[0].quantity" into nested errors.
    formik.setErrors(fields.reduce((errors, [name, text]) => setIn(errors, name, text), {}))
  } else {
    toast.error(error.message)
  }
}
