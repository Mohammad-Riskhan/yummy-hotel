import { toast } from 'sonner'
import { FormDialog } from '@/components/common/FormDialog'
import { PasswordField } from '@/components/form/PasswordField'
import { SelectField } from '@/components/form/SelectField'
import { SwitchField } from '@/components/form/SwitchField'
import { TextField } from '@/components/form/TextField'
import { ROLE_OPTIONS, ROLES } from '@/lib/constants'
import { useCreateUser, useUpdateUser } from '../hooks/useUsers'
import { createUserSchema, updateUserSchema } from '../schemas/userSchemas'

/** Adds a user, or edits one when `user` is given. */
export function UserFormDialog({ user, onClose }) {
  const createUser = useCreateUser()
  const updateUser = useUpdateUser()

  if (user) {
    return (
      <FormDialog
        title={`Edit ${user.username}`}
        description="Changes apply immediately, even if this person is logged in."
        initialValues={{ fullName: user.fullName, role: user.role, active: user.active }}
        validationSchema={updateUserSchema}
        onSubmit={async (values) => {
          await updateUser.mutateAsync({ id: user.id, ...values })
          toast.success('User saved.')
        }}
        onClose={onClose}
      >
        <TextField name="fullName" label="Full name" />
        <SelectField name="role" label="Role" options={ROLE_OPTIONS} />
        <SwitchField name="active" label="Active" hint="Inactive users cannot log in." />
      </FormDialog>
    )
  }

  return (
    <FormDialog
      title="Add user"
      description="They choose their own password when they first log in."
      initialValues={{ fullName: '', username: '', role: ROLES.CASHIER, password: '' }}
      validationSchema={createUserSchema}
      submitLabel="Add user"
      onSubmit={async (values) => {
        await createUser.mutateAsync(values)
        toast.success('User added.')
      }}
      onClose={onClose}
    >
      <TextField name="fullName" label="Full name" autoComplete="off" />
      <TextField name="username" label="Username" autoComplete="off" />
      <SelectField name="role" label="Role" options={ROLE_OPTIONS} />
      <PasswordField
        name="password"
        label="Temporary password"
        hint="At least 8 characters."
        autoComplete="new-password"
      />
    </FormDialog>
  )
}
