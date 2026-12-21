import { useState } from 'react'
import { PlusIcon } from 'lucide-react'
import { DataTable } from '@/components/common/DataTable'
import { EmptyState } from '@/components/common/EmptyState'
import { PageHeader } from '@/components/common/PageHeader'
import { StatusBadge } from '@/components/common/StatusBadge'
import { Button } from '@/components/ui/button'
import { ResetPasswordDialog } from '@/features/users/components/ResetPasswordDialog'
import { UserFormDialog } from '@/features/users/components/UserFormDialog'
import { useUsers } from '@/features/users/hooks/useUsers'
import { ROLE_LABELS } from '@/lib/constants'

export default function UsersPage() {
  const users = useUsers()
  // { type: 'form' | 'password', user? }
  const [dialog, setDialog] = useState(null)
  const closeDialog = () => setDialog(null)

  const columns = [
    { key: 'name', header: 'Name', cell: (user) => <span className="font-medium">{user.fullName}</span> },
    { key: 'username', header: 'Username', cell: (user) => user.username },
    { key: 'role', header: 'Role', cell: (user) => ROLE_LABELS[user.role] },
    {
      key: 'status',
      header: 'Status',
      cell: (user) => (
        <StatusBadge tone={user.active ? 'success' : 'neutral'}>
          {user.active ? 'Active' : 'Inactive'}
        </StatusBadge>
      ),
    },
    {
      key: 'actions',
      header: <span className="sr-only">Actions</span>,
      align: 'right',
      cell: (user) => (
        <div className="flex justify-end gap-1">
          <Button
            variant="ghost"
            className="h-11 px-3"
            aria-label={`Edit ${user.username}`}
            onClick={() => setDialog({ type: 'form', user })}
          >
            Edit
          </Button>
          <Button
            variant="ghost"
            className="h-11 px-3"
            aria-label={`Reset password for ${user.username}`}
            onClick={() => setDialog({ type: 'password', user })}
          >
            Reset password
          </Button>
        </div>
      ),
    },
  ]

  return (
    <>
      <PageHeader
        title="Users"
        description="People who can log in to Yummy POS."
        actions={
          <Button className="h-11 px-5" onClick={() => setDialog({ type: 'form' })}>
            <PlusIcon aria-hidden />
            Add user
          </Button>
        }
      />
      <DataTable columns={columns} query={users} empty={<EmptyState title="No users yet" />} />
      {dialog?.type === 'form' && <UserFormDialog user={dialog.user} onClose={closeDialog} />}
      {dialog?.type === 'password' && (
        <ResetPasswordDialog user={dialog.user} onClose={closeDialog} />
      )}
    </>
  )
}
