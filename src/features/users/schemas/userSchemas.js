import * as Yup from 'yup'
import { newPasswordRule } from '@/features/auth/schemas/authSchemas'

const details = {
  fullName: Yup.string().trim().max(100, 'Use at most 100 characters.').required('Enter the full name.'),
  role: Yup.string().required('Select a role.'),
}

export const createUserSchema = Yup.object({
  ...details,
  username: Yup.string()
    .matches(/^[A-Za-z0-9._-]{3,50}$/, 'Use 3 to 50 letters, numbers, dots, dashes or underscores.')
    .required('Enter a username.'),
  password: newPasswordRule,
})

export const updateUserSchema = Yup.object(details)

export const resetPasswordSchema = Yup.object({ newPassword: newPasswordRule })
