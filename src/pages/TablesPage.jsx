import { Settings2Icon } from 'lucide-react'
import { Link } from 'react-router'
import { PageHeader } from '@/components/common/PageHeader'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { TableGrid } from '@/features/orders/components/TableGrid'
import { ROLES } from '@/lib/constants'
import { PATHS } from '@/routes/paths'

export default function TablesPage() {
  const { user } = useAuth()
  const setupButton = user.role !== ROLES.CASHIER && (
    <Button asChild variant="outline" className="h-11 px-5">
      <Link to={PATHS.TABLE_SETUP}>
        <Settings2Icon aria-hidden />
        Set up tables
      </Link>
    </Button>
  )

  return (
    <>
      <PageHeader
        title="Tables"
        description="Choose a free table to start an order, or an occupied table to open its order."
        actions={setupButton}
      />
      <TableGrid />
    </>
  )
}
