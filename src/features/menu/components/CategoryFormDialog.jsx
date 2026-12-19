import { toast } from 'sonner'
import { FormDialog } from '@/components/common/FormDialog'
import { SwitchField } from '@/components/form/SwitchField'
import { TextField } from '@/components/form/TextField'
import { useCreateCategory, useUpdateCategory } from '../hooks/useMenu'
import { categorySchema } from '../schemas/menuSchemas'

/** Adds a category, or edits one when `category` is given. */
export function CategoryFormDialog({ category, nextSortOrder, onClose }) {
  const createCategory = useCreateCategory()
  const updateCategory = useUpdateCategory()

  const handleSubmit = async (values) => {
    const request = { ...values, sortOrder: Number(values.sortOrder) }
    if (category) {
      await updateCategory.mutateAsync({ id: category.id, ...request })
      toast.success('Category saved.')
    } else {
      await createCategory.mutateAsync(request)
      toast.success('Category added.')
    }
  }

  return (
    <FormDialog
      title={category ? `Edit ${category.name}` : 'Add category'}
      description="Categories group the menu on the order screen, e.g. Rice, Kottu or Drinks."
      initialValues={{
        name: category?.name ?? '',
        sortOrder: String(category?.sortOrder ?? nextSortOrder),
        active: category?.active ?? true,
      }}
      validationSchema={categorySchema}
      submitLabel={category ? 'Save' : 'Add category'}
      onSubmit={handleSubmit}
      onClose={onClose}
    >
      <TextField name="name" label="Name" autoComplete="off" />
      <TextField
        name="sortOrder"
        label="Display order"
        hint="Lower numbers come first."
        inputMode="numeric"
        autoComplete="off"
      />
      {category && (
        <SwitchField
          name="active"
          label="Active"
          hint="When inactive, all items in this category are hidden from the order screen."
        />
      )}
    </FormDialog>
  )
}
