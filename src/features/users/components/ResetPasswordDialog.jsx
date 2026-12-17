import { toast } from 'sonner'
import { FormDialog } from '@/components/common/FormDialog'
import { PasswordField } from '@/components/form/PasswordField'
import { useResetPassword } from '../hooks/useUsers'
import { resetPasswordSchema } from '../schemas/userSchemas'

export function ResetPasswordDialog({ user, onClose }) {
  const resetPassword = useResetPassword()

  return (
    <FormDialog
      title={`Reset password for ${user.username}`}
      description="This also unlocks the account. They choose a new password at the next login."
      initialValues={{ newPassword: '' }}
      validationSchema={resetPasswordSchema}
      submitLabel="Reset password"
      onSubmit={async (values) => {
        await resetPassword.mutateAsync({ id: user.id, ...values })
        toast.success('Password reset.')
      }}
      onClose={onClose}
    >
      <PasswordField
        name="newPassword"
        label="Temporary password"
        hint="At least 8 characters."
        autoComplete="new-password"
      />
    </FormDialog>
  )
}
