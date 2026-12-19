import { Form, Formik } from 'formik'
import { toast } from 'sonner'
import { SubmitButton } from '@/components/form/SubmitButton'
import { showApiError } from '@/lib/formErrors'
import { useUpdateMenuItem } from '../hooks/useMenu'
import { menuItemSchema } from '../schemas/menuSchemas'
import { MenuItemFields } from './MenuItemFields'

export function MenuItemDetailsForm({ item }) {
  const updateMenuItem = useUpdateMenuItem()

  const handleSubmit = async (values, formik) => {
    try {
      await updateMenuItem.mutateAsync({
        id: item.id,
        name: values.name,
        categoryId: Number(values.categoryId),
        price: Number(values.price),
        active: item.active,
      })
      toast.success('Details saved.')
    } catch (error) {
      showApiError(error, formik)
    }
  }

  return (
    <Formik
      initialValues={{ name: item.name, categoryId: String(item.categoryId), price: item.price.toFixed(2) }}
      enableReinitialize
      validationSchema={menuItemSchema}
      onSubmit={handleSubmit}
    >
      {({ dirty, isSubmitting }) => (
        <Form className="grid gap-5" noValidate>
          <MenuItemFields currentCategoryId={item.categoryId} />
          <SubmitButton className="justify-self-end" disabled={!dirty || isSubmitting}>
            Save details
          </SubmitButton>
        </Form>
      )}
    </Formik>
  )
}
