import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth Services
export const authService = {
  register: (name, email, password) =>
    api.post('/auth/register', { name, email, password }),
  login: (email, password) =>
    api.post('/auth/login', { email, password }),
  getMe: () =>
    api.get('/auth/me'),
};

// Product Services
export const productService = {
  getProducts: (search, category, minPrice, maxPrice, page, limit) =>
    api.get('/products', {
      params: { search, category, minPrice, maxPrice, page, limit },
    }),
  getProduct: (id) =>
    api.get(`/products/${id}`),
  createProduct: (product) =>
    api.post('/products', product),
  updateProduct: (id, product) =>
    api.put(`/products/${id}`, product),
  deleteProduct: (id) =>
    api.delete(`/products/${id}`),
};

export { api };
export default api;
