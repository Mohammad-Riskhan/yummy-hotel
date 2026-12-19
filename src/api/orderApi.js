import { axiosClient } from './axiosClient'

const getData = (response) => response.data

/** Every change returns the whole updated order. */
export const orderApi = {
  getOrders: (params) => axiosClient.get('/orders', { params }).then(getData),
  getOrder: (id) => axiosClient.get(`/orders/${id}`).then(getData),
  createOrder: (values) => axiosClient.post('/orders', values).then(getData),
  updateOrder: (id, values) => axiosClient.put(`/orders/${id}`, values).then(getData),

  addLine: (id, values) => axiosClient.post(`/orders/${id}/lines`, values).then(getData),
  updateLine: (id, { lineId, ...values }) =>
    axiosClient.put(`/orders/${id}/lines/${lineId}`, values).then(getData),
  removeLine: (id, lineId) => axiosClient.delete(`/orders/${id}/lines/${lineId}`).then(getData),
  voidLine: (id, { lineId, ...values }) =>
    axiosClient.post(`/orders/${id}/lines/${lineId}/void`, values).then(getData),

  send: (id) => axiosClient.post(`/orders/${id}/send`).then(getData),
  updateDeliveryStatus: (id, status) =>
    axiosClient.put(`/orders/${id}/delivery-status`, { status }).then(getData),
  cancel: (id, values) => axiosClient.post(`/orders/${id}/cancel`, values).then(getData),
}
