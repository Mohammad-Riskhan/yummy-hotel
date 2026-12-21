import { axiosClient } from './axiosClient'

const getData = (response) => response.data

export const stockApi = {
  getIngredients: () => axiosClient.get('/ingredients').then(getData),
  createIngredient: (values) => axiosClient.post('/ingredients', values).then(getData),
  updateIngredient: ({ id, ...values }) => axiosClient.put(`/ingredients/${id}`, values).then(getData),

  getLowStock: () => axiosClient.get('/stock/low').then(getData),
  getMovements: ({ ingredientId, page }) =>
    axiosClient.get('/stock/movements', { params: { ingredientId, page } }).then(getData),
  recordWastage: (values) => axiosClient.post('/stock/wastage', values).then(getData),
  adjustStock: (values) => axiosClient.post('/stock/adjustments', values).then(getData),
}
