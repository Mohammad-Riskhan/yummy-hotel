import { axiosClient } from './axiosClient'

export const userApi = {
  getUsers: () => axiosClient.get('/users').then((response) => response.data),
  createUser: (values) => axiosClient.post('/users', values).then((response) => response.data),
  updateUser: ({ id, ...values }) =>
    axiosClient.put(`/users/${id}`, values).then((response) => response.data),
  resetPassword: ({ id, newPassword }) =>
    axiosClient.post(`/users/${id}/reset-password`, { newPassword }),
}
