import { axiosClient } from './axiosClient'

const getData = (response) => response.data

export const purchaseApi = {
  getPurchases: (page) => axiosClient.get('/purchases', { params: { page } }).then(getData),
  getPurchase: (id) => axiosClient.get(`/purchases/${id}`).then(getData),
  createPurchase: (values) => axiosClient.post('/purchases', values).then(getData),
}
