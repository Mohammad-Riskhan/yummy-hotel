import { useState } from 'react'
import { Form, Formik } from 'formik'
import { Navigate } from 'react-router'
import { PasswordField } from '@/components/form/PasswordField'
import { SubmitButton } from '@/components/form/SubmitButton'
import { TextField } from '@/components/form/TextField'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { loginSchema } from '@/features/auth/schemas/authSchemas'
import { PATHS } from '@/routes/paths'

// Optional, from .env.development.local or .env.production.local (never committed).
// In a production build, anyone who can open the app can read these values.
const INITIAL_VALUES = {
  username: import.meta.env.VITE_LOGIN_USERNAME ?? '',
  password: import.meta.env.VITE_LOGIN_PASSWORD ?? '',
}

export default function LoginPage() {
  const { user, login } = useAuth()
  const [error, setError] = useState(null)

  if (user) {
    return <Navigate to={PATHS.HOME} replace />
  }

  const handleSubmit = async (values) => {
    setError(null)
    try {
      await login(values)
    } catch (apiError) {
      setError(apiError.message)
    }
  }

  return (
    <>
      <h1 className="mb-6 text-xl font-semibold">Log in</h1>
      <Formik
        initialValues={INITIAL_VALUES}
        validationSchema={loginSchema}
        onSubmit={handleSubmit}
      >
        <Form className="grid gap-5" noValidate>
          {error && (
            <p role="alert" className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
              {error}
            </p>
          )}
          <TextField name="username" label="Username" autoComplete="username" autoFocus />
          <PasswordField name="password" label="Password" autoComplete="current-password" />
          <SubmitButton className="w-full">Log in</SubmitButton>
        </Form>
      </Formik>
    </>
  )
}
