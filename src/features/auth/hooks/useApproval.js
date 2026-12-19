import { use } from 'react'
import { ApprovalContext } from '@/context/ApprovalContext'

/**
 * Returns `withApproval(send)`. It calls `send()`, and when the server asks for a manager it opens
 * the approval pop-up and calls `send(approver)`. Resolves to the result of the request.
 */
export const useApproval = () => use(ApprovalContext)
