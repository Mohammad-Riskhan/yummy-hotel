import { Loader2Icon } from 'lucide-react'

export function LoadingState({ label = 'Loading' }) {
  return (
    <div role="status" className="flex items-center justify-center gap-2 p-10 text-muted-foreground">
      <Loader2Icon className="size-5 animate-spin" aria-hidden />
      {label}
    </div>
  )
}
