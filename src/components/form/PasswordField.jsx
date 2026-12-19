import { useState } from 'react'
import { EyeIcon, EyeOffIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { FormField } from './FormField'

export function PasswordField({ name, label, hint, ...props }) {
  const [visible, setVisible] = useState(false)

  return (
    <FormField name={name} label={label} hint={hint}>
      {({ field, inputProps }) => (
        <div className="relative">
          <Input
            className="h-11 pr-12"
            type={visible ? 'text' : 'password'}
            {...field}
            {...inputProps}
            {...props}
          />
          <Button
            type="button"
            variant="ghost"
            className="absolute inset-y-0 right-0 size-11"
            aria-label={visible ? 'Hide password' : 'Show password'}
            onClick={() => setVisible(!visible)}
          >
            {visible ? <EyeOffIcon /> : <EyeIcon />}
          </Button>
        </div>
      )}
    </FormField>
  )
}
