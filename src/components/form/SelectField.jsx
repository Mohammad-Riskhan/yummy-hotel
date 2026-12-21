import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { FormField } from './FormField'

/** `options` is a list of { value, label }. */
export function SelectField({ name, label, hint, hideLabel, options, placeholder = 'Select' }) {
  return (
    <FormField name={name} label={label} hint={hint} hideLabel={hideLabel}>
      {({ field, helpers, inputProps }) => (
        <Select value={field.value} onValueChange={(value) => helpers.setValue(value)}>
          <SelectTrigger className="w-full data-[size=default]:h-11" {...inputProps}>
            <SelectValue placeholder={placeholder} />
          </SelectTrigger>
          <SelectContent>
            {options.map((option) => (
              <SelectItem key={option.value} value={option.value} className="min-h-11">
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}
    </FormField>
  )
}
