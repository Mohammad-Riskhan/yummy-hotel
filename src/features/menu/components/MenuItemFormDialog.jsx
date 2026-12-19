import { useNavigate } from 'react-router'
import { toast } from 'sonner'
import { FormDialog } from '@/components/common/FormDialog'
import { PATHS } from '@/routes/paths'
import { useCreateMenuItem } from '../hooks/useMenu'
import { menuItemSchema } from '../schemas/menuSchemas'
import { MenuItemFields } from './MenuItemFields'

/** Adds an item, then opens its page to enter the recipe. */
export function MenuItemFormDialog({ onClose }) {
  const createMenuItem = useCreateMenuItem()
  const navigate = useNavigate()

  return (
    <FormDialog
      title="Add menu item"
      description="Next, you add its recipe. The item can be sold after that."
      initialValues={{ name: '', categoryId: '', price: '' }}
      validationSchema={menuItemSchema}
      submitLabel="Continue to recipe"
      onSubmit={async (values) => {
        const item = await createMenuItem.mutateAsync({
          name: values.name,
          categoryId: Number(values.categoryId),
          price: Number(values.price),
        })
        toast.success('Item added. Now add its recipe.')
        navigate(PATHS.menuItem(item.id))
      }}
      onClose={onClose}
    >
      <MenuItemFields />
    </FormDialog>
  )
}
