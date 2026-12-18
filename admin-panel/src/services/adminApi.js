import axios from 'axios';

// Backend Base URL
// In development, default to local express server
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create Axios Instance
const adminApi = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

// Request Interceptor: Attach JWT Token
adminApi.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('shopkart_admin_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor: Handle Global Errors & Auth Expiry
adminApi.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    if (error.response) {
      if (error.response.status === 401 || error.response.status === 403) {
        // Token expired or unauthorized
        localStorage.removeItem('shopkart_admin_token');
        localStorage.removeItem('shopkart_admin_user');
        if (window.location.pathname !== '/login') {
          window.location.href = '/login';
        }
      }
      return Promise.reject(error.response.data || { message: error.message });
    }
    return Promise.reject({ message: error.message || 'Network connection failed' });
  }
);

// Auth Service
export const adminAuthService = {
  login: async (email, password) => {
    return adminApi.post('/admin/auth/login', { email, password });
  },
  getProfile: async () => {
    return adminApi.get('/admin/auth/me');
  },
  logout: () => {
    localStorage.removeItem('shopkart_admin_token');
    localStorage.removeItem('shopkart_admin_user');
  },
  getCurrentUser: () => {
    try {
      const u = localStorage.getItem('shopkart_admin_user');
      return u ? JSON.parse(u) : null;
    } catch {
      return null;
    }
  },
  isAuthenticated: () => {
    return !!localStorage.getItem('shopkart_admin_token');
  },
};

// Dashboard & Analytics Service
export const adminDashboardService = {
  getOverviewMetrics: async () => {
    return adminApi.get('/admin/dashboard/overview');
  },
  getRecentOrders: async () => {
    return adminApi.get('/admin/dashboard/recent-orders');
  },
  getTopSellers: async () => {
    return adminApi.get('/admin/dashboard/top-sellers');
  },
};

// Products Management Service
export const adminProductService = {
  getAll: async (params) => adminApi.get('/admin/products', { params }),
  getById: async (id) => adminApi.get(`/admin/products/${id}`),
  create: async (data) => adminApi.post('/admin/products', data),
  update: async (id, data) => adminApi.put(`/admin/products/${id}`, data),
  delete: async (id) => adminApi.delete(`/admin/products/${id}`),
};

// Categories & Brands Service
export const adminCategoryService = {
  getAll: async () => adminApi.get('/admin/categories'),
  getBrands: async () => adminApi.get('/admin/brands'),
};

// Orders Management Service
export const adminOrderService = {
  getAll: async (params) => adminApi.get('/admin/orders', { params }),
  updateStatus: async (id, status) => adminApi.patch(`/admin/orders/${id}/status`, { status }),
};

// Customers Management Service
export const adminCustomerService = {
  getAll: async (params) => adminApi.get('/admin/customers', { params }),
  updateStatus: async (id, isBlocked) => adminApi.patch(`/admin/customers/${id}/status`, { isBlocked }),
};

// Sellers Management Service
export const adminSellerService = {
  getAll: async (params) => adminApi.get('/admin/sellers', { params }),
  updateStatus: async (id, isVerified) => adminApi.patch(`/admin/sellers/${id}/verify`, { isVerified }),
};

// Health Check
export const checkBackendHealth = async () => {
  return adminApi.get('/health');
};

export default adminApi;
