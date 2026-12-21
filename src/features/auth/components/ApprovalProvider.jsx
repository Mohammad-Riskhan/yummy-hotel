import { useCallback, useState } from 'react'
import { FormDialog } from '@/components/common/FormDialog'
import { PasswordField } from '@/components/form/PasswordField'
import { TextField } from '@/components/form/TextField'
import { ApprovalContext } from '@/context/ApprovalContext'
import { APPROVAL_CANCELLED } from '@/lib/formErrors'
import { approvalSchema } from '../schemas/authSchemas'

export function ApprovalProvider({ children }) {
  // { message, send, resolve, reject } while a manager is needed
  const [request, setRequest] = useState(null)

  const withApproval = useCallback(async (send) => {
    try {
      return await send()
    } catch (error) {
      if (error.code !== 'APPROVAL_REQUIRED') {
        throw error
      }
      return new Promise((resolve, reject) => {
        setRequest({ message: error.message, send, resolve, reject })
      })
    }
  }, [])

  const handleSubmit = async (approver) => {
    try {
      request.resolve(await request.send(approver))
    } catch (error) {
      if (error.code === 'APPROVAL_INVALID') {
        // Stay open, so the manager can try again.
        throw { ...error, fieldErrors: { password: error.message } }
      }
      request.reject(error)
    }
  }

  const handleClose = () => {
    // Has no effect when the request was already approved.
    request.reject({ code: APPROVAL_CANCELLED })
    setRequest(null)
  }

  return (
    <ApprovalContext value={withApproval}>
      {children}
      {request && (
        <FormDialog
          title="Manager approval"
          description={request.message}
          initialValues={{ username: '', password: '' }}
          validationSchema={approvalSchema}
          submitLabel="Approve"
          onSubmit={handleSubmit}
          onClose={handleClose}
        >
          <TextField name="username" label="Manager username" autoComplete="off" />
          {/* new-password stops the browser from saving or filling a login here. */}
          <PasswordField name="password" label="Manager password" autoComplete="new-password" />
        </FormDialog>
      )}
    </ApprovalContext>
  )
}
