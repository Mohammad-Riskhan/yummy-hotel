import { axiosClient } from './axiosClient'

const getData = (response) => response.data

export const settingApi = {
  getSettings: () => axiosClient.get('/settings').then(getData),
  updateSettings: (values) => axiosClient.put('/settings', values).then(getData),
  uploadLogo: (file) => {
    const form = new FormData()
    form.append('file', file)
    return axiosClient.post('/settings/logo', form).then(getData)
  },
  removeLogo: () => axiosClient.delete('/settings/logo').then(getData),
}
