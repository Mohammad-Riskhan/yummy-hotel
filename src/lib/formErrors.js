import { setIn } from 'formik'
import { toast } from 'sonner'

/** The user closed the approval pop-up. This is not an error to show. */
export const APPROVAL_CANCELLED = 'APPROVAL_CANCELLED'

/** Shows backend errors under their fields, or as a toast when there is no matching field. */
export const showApiError = (error, formik) => {
  if (error.code === APPROVAL_CANCELLED) {
    return
  }
  const fields = Object.entries(error.fieldErrors ?? {})
  if (formik && fields.length > 0) {
    // setIn turns names such as "lines[0].quantity" into nested errors.
    formik.setErrors(fields.reduce((errors, [name, text]) => setIn(errors, name, text), {}))
  } else {
    toast.error(error.message)
  }
}
