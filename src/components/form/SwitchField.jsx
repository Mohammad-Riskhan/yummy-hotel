import { Switch } from '@/components/ui/switch'
import { FormField } from './FormField'

export function SwitchField({ name, label, hint }) {
  return (
    <FormField name={name} label={label} hint={hint}>
      {({ field, helpers, inputProps }) => (
        <Switch
          checked={field.value}
          onCheckedChange={(checked) => helpers.setValue(checked)}
          {...inputProps}
        />
      )}
    </FormField>
  )
}
