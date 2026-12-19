import { Form, Formik } from 'formik'
import { SubmitButton } from '@/components/form/SubmitButton'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { showApiError } from '@/lib/formErrors'

/** Pop-up with a Formik form. Closes after a successful save and keeps the values after an error. */
export function FormDialog({
  title,
  description,
  initialValues,
  validationSchema,
  validate,
  submitLabel = 'Save',
  closeLabel = 'Cancel',
  onSubmit,
  onClose,
  children,
}) {
  const handleSubmit = async (values, formik) => {
    try {
      await onSubmit(values)
      onClose()
    } catch (error) {
      showApiError(error, formik)
    }
  }

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[calc(100svh-2rem)] overflow-y-auto sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          validate={validate}
          onSubmit={handleSubmit}
        >
          <Form className="grid gap-5" noValidate>
            {children}
            <div className="flex justify-end gap-2">
              <DialogClose asChild>
                <Button type="button" variant="outline" className="h-11 px-5">
                  {closeLabel}
                </Button>
              </DialogClose>
              <SubmitButton>{submitLabel}</SubmitButton>
            </div>
          </Form>
        </Formik>
      </DialogContent>
    </Dialog>
  )
}
