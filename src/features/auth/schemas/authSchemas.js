import * as Yup from 'yup'

export const newPasswordRule = Yup.string()
  .min(8, 'Use at least 8 characters.')
  .max(72, 'Use at most 72 characters.')
  .required('Enter a new password.')

export const loginSchema = Yup.object({
  username: Yup.string().trim().required('Enter your username.'),
  password: Yup.string().required('Enter your password.'),
})

export const approvalSchema = Yup.object({
  username: Yup.string().trim().required("Enter the manager's username."),
  password: Yup.string().required("Enter the manager's password."),
})

export const changePasswordSchema = Yup.object({
  currentPassword: Yup.string().required('Enter your current password.'),
  newPassword: newPasswordRule.notOneOf(
    [Yup.ref('currentPassword')],
    'Choose a different password.',
  ),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('newPassword')], 'The passwords do not match.')
    .required('Enter the new password again.'),
})
