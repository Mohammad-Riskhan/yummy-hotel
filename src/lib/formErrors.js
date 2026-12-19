import { toast } from 'sonner'

/** Shows backend errors under their fields, or as a toast when there is no matching field. */
export const showApiError = (error, formik) => {
  const fields = Object.keys(error.fieldErrors ?? {})
  if (formik && fields.length > 0) {
    formik.setErrors(error.fieldErrors)
  } else {
    toast.error(error.message)
  }
}
