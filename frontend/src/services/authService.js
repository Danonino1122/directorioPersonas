import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

// Configurar axios base
const api = axios.create({
  baseURL: API_URL,
});

// Interceptor para agregar token automáticamente
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Interceptor para manejar errores de autenticación
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authService = {
  login: async (email, password) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },

  register: async (name, email, password) => {
    const response = await api.post('/auth/register', { name, email, password });
    return response.data;
  },

  getCurrentUser: async () => {
    const response = await api.get('/auth/me');
    return response.data.user;
  }
};

export const personService = {
  getAll: async () => {
    const response = await api.get('/persons');
    return response.data;
  },

  create: async (personData) => {
    const response = await api.post('/persons', personData);
    return response.data;
  },

  update: async (id, personData) => {
    const response = await api.put(`/persons/${id}`, personData);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/persons/${id}`);
    return response.data;
  }
};

export default api;