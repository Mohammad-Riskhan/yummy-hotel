import { axiosClient } from './axiosClient'

const getData = (response) => response.data

export const tableApi = {
  getTables: () => axiosClient.get('/tables').then(getData),
  createTable: (values) => axiosClient.post('/tables', values).then(getData),
  updateTable: ({ id, ...values }) => axiosClient.put(`/tables/${id}`, values).then(getData),
}
