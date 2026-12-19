import { axiosClient } from './axiosClient'

const getData = (response) => response.data

export const menuApi = {
  getCategories: () => axiosClient.get('/categories').then(getData),
  createCategory: (values) => axiosClient.post('/categories', values).then(getData),
  updateCategory: ({ id, ...values }) => axiosClient.put(`/categories/${id}`, values).then(getData),

  getMenuItems: () => axiosClient.get('/menu-items').then(getData),
  createMenuItem: (values) => axiosClient.post('/menu-items', values).then(getData),
  updateMenuItem: ({ id, ...values }) => axiosClient.put(`/menu-items/${id}`, values).then(getData),

  getRecipe: (id) => axiosClient.get(`/menu-items/${id}/recipe`).then(getData),
  updateRecipe: ({ id, lines }) =>
    axiosClient.put(`/menu-items/${id}/recipe`, { lines }).then(getData),

  uploadImage: ({ id, file }) => {
    const form = new FormData()
    form.append('file', file)
    return axiosClient.post(`/menu-items/${id}/image`, form).then(getData)
  },
  removeImage: (id) => axiosClient.delete(`/menu-items/${id}/image`).then(getData),
}

export const getMenuImageUrl = (imagePath) =>
  `${import.meta.env.VITE_API_BASE_URL}/menu-images/${imagePath}`
