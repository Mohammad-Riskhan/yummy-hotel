import { axiosClient } from './axiosClient'

const getData = (response) => response.data

export const stockApi = {
  getIngredients: () => axiosClient.get('/ingredients').then(getData),
  createIngredient: (values) => axiosClient.post('/ingredients', values).then(getData),
  updateIngredient: ({ id, ...values }) => axiosClient.put(`/ingredients/${id}`, values).then(getData),
}
