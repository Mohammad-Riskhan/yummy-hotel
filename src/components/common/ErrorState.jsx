import { TriangleAlertIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function ErrorState({ message, onRetry }) {
  return (
    <div role="alert" className="flex flex-col items-center gap-3 p-10 text-center">
      <TriangleAlertIcon className="size-8 text-destructive" aria-hidden />
      <p className="max-w-sm">{message}</p>
      {onRetry && (
        <Button variant="outline" className="h-11 px-5" onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  )
}
