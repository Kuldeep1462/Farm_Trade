/**
 * API service for communicating with the Django backend.
 */
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Farmers API
export const farmersAPI = {
  getAll: () => api.get('/farmers/'),
  getOne: (id) => api.get(`/farmers/${id}/`),
  create: (data) => api.post('/farmers/', data),
  update: (id, data) => api.put(`/farmers/${id}/`, data),
  patch: (id, data) => api.patch(`/farmers/${id}/`, data),
  delete: (id) => api.delete(`/farmers/${id}/`),
  getStatistics: () => api.get('/farmers/statistics/'),
};

// Land Parcels API
export const landParcelsAPI = {
  getAll: () => api.get('/land-parcels/'),
  getOne: (id) => api.get(`/land-parcels/${id}/`),
  create: (data) => api.post('/land-parcels/', data),
  update: (id, data) => api.put(`/land-parcels/${id}/`, data),
  delete: (id) => api.delete(`/land-parcels/${id}/`),
};

// Crops API
export const cropsAPI = {
  getAll: () => api.get('/crops/'),
  getOne: (id) => api.get(`/crops/${id}/`),
  create: (data) => api.post('/crops/', data),
  update: (id, data) => api.put(`/crops/${id}/`, data),
  delete: (id) => api.delete(`/crops/${id}/`),
};

// Schemes API
export const schemesAPI = {
  getAll: () => api.get('/schemes/'),
  getOne: (id) => api.get(`/schemes/${id}/`),
  create: (data) => api.post('/schemes/', data),
  update: (id, data) => api.put(`/schemes/${id}/`, data),
  delete: (id) => api.delete(`/schemes/${id}/`),
  getStatistics: () => api.get('/schemes/statistics/'),
};

// Scheme Applications API
export const schemeApplicationsAPI = {
  getAll: () => api.get('/scheme-applications/'),
  getOne: (id) => api.get(`/scheme-applications/${id}/`),
  create: (data) => api.post('/scheme-applications/', data),
  update: (id, data) => api.put(`/scheme-applications/${id}/`, data),
  patch: (id, data) => api.patch(`/scheme-applications/${id}/`, data),
  delete: (id) => api.delete(`/scheme-applications/${id}/`),
  getStatistics: () => api.get('/scheme-applications/statistics/'),
};

export default api;
