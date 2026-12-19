import { ArrowLeftIcon } from 'lucide-react'
import { Link } from 'react-router'
import { Button } from '@/components/ui/button'

export function BackLink({ to, children }) {
  return (
    <Button asChild variant="ghost" className="mb-2 -ml-3 h-11 px-3">
      <Link to={to}>
        <ArrowLeftIcon aria-hidden />
        {children}
      </Link>
    </Button>
  )
}
