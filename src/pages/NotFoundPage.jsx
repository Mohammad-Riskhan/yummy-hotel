import { Link } from 'react-router'
import { EmptyState } from '@/components/common/EmptyState'
import { Button } from '@/components/ui/button'
import { PATHS } from '@/routes/paths'

export default function NotFoundPage() {
  return (
    <EmptyState
      title="Page not found"
      action={
        <Button asChild variant="outline" className="mt-2 h-11 px-5">
          <Link to={PATHS.HOME}>Go to Home</Link>
        </Button>
      }
    />
  )
}
