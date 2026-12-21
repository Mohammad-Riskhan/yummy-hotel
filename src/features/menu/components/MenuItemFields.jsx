import { MoneyField } from '@/components/form/MoneyField'
import { SelectField } from '@/components/form/SelectField'
import { TextField } from '@/components/form/TextField'
import { useCategories } from '../hooks/useMenu'

/** Name, category and price, shared by the add pop-up and the item page. */
export function MenuItemFields({ currentCategoryId }) {
  const { data: categories = [] } = useCategories()
  const options = categories
    .filter((category) => category.active || category.id === currentCategoryId)
    .map((category) => ({ value: String(category.id), label: category.name }))

  return (
    <>
      <TextField name="name" label="Name" hint="Add each size as its own item, e.g. Fried Rice (Large)." autoComplete="off" />
      <SelectField name="categoryId" label="Category" options={options} placeholder="Select a category" />
      <MoneyField name="price" label="Selling price" />
    </>
  )
}
