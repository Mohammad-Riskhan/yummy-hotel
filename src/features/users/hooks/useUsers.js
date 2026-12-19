import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { userApi } from '@/api/userApi'

const USERS_KEY = ['users']

export const useUsers = () => useQuery({ queryKey: USERS_KEY, queryFn: userApi.getUsers })

const useUserMutation = (mutationFn) => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: USERS_KEY }),
  })
}

export const useCreateUser = () => useUserMutation(userApi.createUser)
export const useUpdateUser = () => useUserMutation(userApi.updateUser)
export const useResetPassword = () => useUserMutation(userApi.resetPassword)
