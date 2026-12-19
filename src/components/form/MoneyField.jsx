import { Input } from '@/components/ui/input'
import { FormField } from './FormField'

/** `suffix` is for a unit, e.g. "/ kg". */
export function MoneyField({ name, label, hint, hideLabel, suffix, ...props }) {
  return (
    <FormField name={name} label={label} hint={hint} hideLabel={hideLabel}>
      {({ field, inputProps }) => (
        <div className="relative">
          <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-muted-foreground">
            Rs.
          </span>
          <Input
            className="h-11 pr-16 pl-10 tabular-nums"
            inputMode="decimal"
            autoComplete="off"
            {...field}
            {...inputProps}
            {...props}
          />
          {suffix && (
            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-muted-foreground">
              {suffix}
            </span>
          )}
        </div>
      )}
    </FormField>
  )
}
