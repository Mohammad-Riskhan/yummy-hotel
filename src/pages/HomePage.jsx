import { EmptyState } from '@/components/common/EmptyState'
import { PageHeader } from '@/components/common/PageHeader'
import { useAuth } from '@/features/auth/hooks/useAuth'

// Temporary: "/" will open POS for cashiers and the Dashboard for managers and admins.
export default function HomePage() {
  const { user } = useAuth()
  return (
    <>
      <PageHeader title={`Welcome, ${user.fullName}`} />
      <div className="rounded-xl border bg-card">
        <EmptyState
          title="You are logged in"
          description="The menu, orders and reports will appear here as they are built."
        />
      </div>
    </>
  )
}
