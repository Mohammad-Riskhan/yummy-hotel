import { Form, Formik } from 'formik'
import { useNavigate } from 'react-router'
import { toast } from 'sonner'
import { PasswordField } from '@/components/form/PasswordField'
import { SubmitButton } from '@/components/form/SubmitButton'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { changePasswordSchema } from '@/features/auth/schemas/authSchemas'
import { showApiError } from '@/lib/formErrors'

export default function ChangePasswordPage() {
  const { user, changePassword, logout } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async ({ currentPassword, newPassword }, formik) => {
    try {
      await changePassword({ currentPassword, newPassword })
      toast.success('Password changed. Log in with your new password.')
    } catch (error) {
      showApiError(error, formik)
    }
  }

  return (
    <>
      <h1 className="text-xl font-semibold">Change password</h1>
      <p className="mt-1 mb-6 text-muted-foreground">
        {user.mustChangePassword
          ? 'Choose your own password before you continue.'
          : 'You will log in again with the new password.'}
      </p>
      <Formik
        initialValues={{ currentPassword: '', newPassword: '', confirmPassword: '' }}
        validationSchema={changePasswordSchema}
        onSubmit={handleSubmit}
      >
        <Form className="grid gap-5" noValidate>
          <PasswordField
            name="currentPassword"
            label="Current password"
            autoComplete="current-password"
            autoFocus
          />
          <PasswordField
            name="newPassword"
            label="New password"
            hint="At least 8 characters."
            autoComplete="new-password"
          />
          <PasswordField
            name="confirmPassword"
            label="New password again"
            autoComplete="new-password"
          />
          <SubmitButton className="w-full">Change password</SubmitButton>
          {user.mustChangePassword ? (
            <Button
              type="button"
              variant="ghost"
              className="h-11"
              onClick={() => logout().catch(showApiError)}
            >
              Log out
            </Button>
          ) : (
            <Button type="button" variant="ghost" className="h-11" onClick={() => navigate(-1)}>
              Cancel
            </Button>
          )}
        </Form>
      </Formik>
    </>
  )
}
