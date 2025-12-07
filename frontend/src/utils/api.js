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

// Auth
export const authAPI = {
  signup: (data) => api.post('/auth/signup', data),
  login: (data) => api.post('/auth/login', data),
  changePassword: (data) => api.post('/auth/change-password', data),
};

// Users (Admin only)
export const userAPI = {
  create: (data) => api.post('/users', data),
  getAll: (params) => api.get('/users', { params }),
  getById: (id) => api.get(`/users/${id}`),
};

// Stores
export const storeAPI = {
  create: (data) => api.post('/stores', data),
  getAll: (params) => api.get('/stores', { params }),
  getById: (id) => api.get(`/stores/${id}`),
};

// Ratings
export const ratingAPI = {
  submit: (storeId, data) => api.post(`/ratings/stores/${storeId}/rate`, data),
  update: (storeId, data) => api.put(`/ratings/stores/${storeId}/rate`, data),
  getStoreRatings: (storeId) => api.get(`/ratings/stores/${storeId}`),
  getMyStoreRatings: () => api.get('/ratings/my-store'),
};

// Dashboard
export const dashboardAPI = {
  getAdminStats: () => api.get('/dashboard/admin/stats'),
};

// Admin
export const adminAPI = {
  getAllRatings: () => api.get('/admin/ratings'),
};

export default api;
