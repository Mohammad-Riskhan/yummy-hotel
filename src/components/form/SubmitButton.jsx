import { useFormikContext } from 'formik'
import { Loader2Icon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function SubmitButton({ children, className, ...props }) {
  const { isSubmitting } = useFormikContext()
  return (
    <Button type="submit" className={cn('h-11 px-5', className)} disabled={isSubmitting} {...props}>
      {isSubmitting && <Loader2Icon className="animate-spin" aria-hidden />}
      {children}
    </Button>
  )
}
