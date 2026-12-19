import { SelectField } from '@/components/form/SelectField'

const OPTIONS = [
  { value: 'false', label: 'No, put the ingredients back in stock' },
  { value: 'true', label: 'Yes, record it as wastage' },
]

export function PreparedField() {
  return <SelectField name="prepared" label="Was the food already made?" options={OPTIONS} />
}
