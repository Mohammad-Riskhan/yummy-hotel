import { Input } from '@/components/ui/input'
import { FormField } from './FormField'

export function TextField({ name, label, hint, ...props }) {
  return (
    <FormField name={name} label={label} hint={hint}>
      {({ field, inputProps }) => (
        <Input className="h-11" {...field} {...inputProps} {...props} />
      )}
    </FormField>
  )
}
