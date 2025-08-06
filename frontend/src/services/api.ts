import axios from 'axios';
import { ApiResponse, User, Employee } from '../types';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor to handle common errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: async (username: string, password: string): Promise<ApiResponse<{ token: string; user: User }>> => {
    const response = await apiClient.post('/auth/login', { username, password });
    return response.data;
  },

  register: async (username: string, email: string, password: string): Promise<ApiResponse<{ token: string; user: User }>> => {
    const response = await apiClient.post('/auth/register', { username, email, password });
    return response.data;
  },
};

// Employee API
export const employeeAPI = {
  getAll: async (): Promise<ApiResponse<Employee[]>> => {
    const response = await apiClient.get('/employees');
    return response.data;
  },

  getById: async (id: string): Promise<ApiResponse<Employee>> => {
    const response = await apiClient.get(`/employees/${id}`);
    return response.data;
  },

  create: async (employee: Omit<Employee, 'id'>): Promise<ApiResponse<Employee>> => {
    const response = await apiClient.post('/employees', employee);
    return response.data;
  },

  update: async (id: string, employee: Partial<Employee>): Promise<ApiResponse<Employee>> => {
    const response = await apiClient.put(`/employees/${id}`, employee);
    return response.data;
  },

  delete: async (id: string): Promise<ApiResponse<void>> => {
    const response = await apiClient.delete(`/employees/${id}`);
    return response.data;
  },
};

export default apiClient;