import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  timeout: 10000
})

// 产品
export const productApi = {
  list: (params) => api.get('/product', { params }),
  getById: (id) => api.get(`/product/${id}`),
  save: (data) => api.post('/product', data),
  update: (data) => api.put('/product', data),
  delete: (id) => api.delete(`/product/${id}`)
}

// 供应商
export const supplierApi = {
  list: (params) => api.get('/supplier', { params }),
  getById: (id) => api.get(`/supplier/${id}`),
  save: (data) => api.post('/supplier', data),
  update: (data) => api.put('/supplier', data),
  delete: (id) => api.delete(`/supplier/${id}`)
}

// 客户
export const customerApi = {
  list: (params) => api.get('/customer', { params }),
  getById: (id) => api.get(`/customer/${id}`),
  save: (data) => api.post('/customer', data),
  update: (data) => api.put('/customer', data),
  delete: (id) => api.delete(`/customer/${id}`)
}

// 采购订单
export const purchaseApi = {
  list: (params) => api.get('/purchase', { params }),
  getById: (id) => api.get(`/purchase/${id}`),
  getItems: (id) => api.get(`/purchase/${id}/items`),
  create: (data) => api.post('/purchase', data),
  receive: (id) => api.put(`/purchase/${id}/receive`)
}

// 销售订单
export const salesApi = {
  list: (params) => api.get('/sales', { params }),
  getById: (id) => api.get(`/sales/${id}`),
  getItems: (id) => api.get(`/sales/${id}/items`),
  create: (data) => api.post('/sales', data),
  ship: (id) => api.put(`/sales/${id}/ship`)
}

export default api
