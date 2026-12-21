import { useId } from 'react'
import { useField } from 'formik'
import { Label } from '@/components/ui/label'

/**
 * Label, hint and error shared by all form fields.
 * `hideLabel` keeps the label for screen readers only, e.g. in repeated rows.
 * `children` receives Formik's field data and the accessibility props for the input.
 */
export function FormField({ name, label, hint, hideLabel, children }) {
  const id = useId()
  const [field, meta, helpers] = useField(name)
  const error = meta.touched ? meta.error : undefined
  const messageId = `${id}-message`

  return (
    <div className="grid gap-2">
      <Label htmlFor={id} className={hideLabel ? 'sr-only' : undefined}>
        {label}
      </Label>
      {children({
        field,
        helpers,
        inputProps: {
          id,
          'aria-invalid': Boolean(error),
          'aria-describedby': error || hint ? messageId : undefined,
        },
      })}
      {(error || hint) && (
        <p
          id={messageId}
          role={error ? 'alert' : undefined}
          className={error ? 'text-sm text-destructive' : 'text-sm text-muted-foreground'}
        >
          {error ?? hint}
        </p>
      )}
    </div>
  )
}
