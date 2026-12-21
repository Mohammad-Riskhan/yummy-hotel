import { axiosClient } from './axiosClient'

const getData = (response) => response.data

export const supplierApi = {
  getSuppliers: () => axiosClient.get('/suppliers').then(getData),
  createSupplier: (values) => axiosClient.post('/suppliers', values).then(getData),
  updateSupplier: ({ id, ...values }) => axiosClient.put(`/suppliers/${id}`, values).then(getData),
}
