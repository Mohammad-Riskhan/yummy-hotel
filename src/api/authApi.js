import { axiosClient } from './axiosClient'

export const authApi = {
  login: (credentials) =>
    axiosClient.post('/auth/login', credentials).then((response) => response.data),
  logout: () => axiosClient.post('/auth/logout'),
  changePassword: (values) => axiosClient.post('/auth/change-password', values),
}
