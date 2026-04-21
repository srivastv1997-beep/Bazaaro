// ═══════════════════════════════════════════════════════════════
// src/services/api.js
// Centralised Axios instance + API service functions.
// All backend calls go through here — never scattered in components.
// In Phase 1 (current), these call dummy data.
// In Phase 2, switch BASE_URL to your real backend.
// ═══════════════════════════════════════════════════════════════
import axios from 'axios';

// ── Axios instance ─────────────────────────────────────────────
// Create a configured instance so we don't repeat headers/baseURL everywhere
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  timeout: 10000,          // 10 second timeout
  headers: {
    'Content-Type': 'application/json',
  },
});

// ── Request interceptor ────────────────────────────────────────
// Automatically attach JWT token to every request if it exists.
// This runs before EVERY request goes out.
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ── Response interceptor ───────────────────────────────────────
// Handle common error scenarios globally.
api.interceptors.response.use(
  (response) => response,      // Pass through successful responses
  (error) => {
    const status = error.response?.status;

    // If 401 Unauthorized → token expired or invalid → force logout
    if (status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      // Redirect to home if not already there
      if (window.location.pathname !== '/') {
        window.location.href = '/';
      }
    }

    // Attach a readable message to the error for UI display
    const message =
      error.response?.data?.error ||
      error.message ||
      'Something went wrong. Please try again.';

    return Promise.reject(new Error(message));
  }
);

// ══════════════════════════════════════════════════════════════
// AUTH SERVICES
// ══════════════════════════════════════════════════════════════
export const authService = {
  signup: (data) => api.post('/auth/signup', data),
  login:  (data) => api.post('/auth/login',  data),
  getMe:  ()     => api.get('/auth/me'),
  logout: ()     => api.post('/auth/logout'),
};

// ══════════════════════════════════════════════════════════════
// PRODUCT SERVICES
// ══════════════════════════════════════════════════════════════
export const productService = {
  // Get all products with optional filters
  // params: { category, search, sort, minPrice, maxPrice, minRating, page, limit }
  getAll: (params = {}) => api.get('/products', { params }),

  // Get single product by ID
  getById: (id) => api.get(`/products/${id}`),

  // Admin/seller: create a product
  create: (data) => api.post('/products', data),

  // Admin/seller: update a product
  update: (id, data) => api.put(`/products/${id}`, data),

  // Admin: delete (soft-delete) a product
  delete: (id) => api.delete(`/products/${id}`),

  // Authenticated user: add a review
  addReview: (id, data) => api.post(`/products/${id}/reviews`, data),
};

// ══════════════════════════════════════════════════════════════
// CART SERVICES
// ══════════════════════════════════════════════════════════════
export const cartService = {
  get:        ()                     => api.get('/cart'),
  add:        (productId, quantity)  => api.post('/cart/add', { productId, quantity }),
  update:     (itemId, quantity)     => api.patch(`/cart/${itemId}`, { quantity }),
  remove:     (itemId)               => api.delete(`/cart/${itemId}`),
  clear:      ()                     => api.delete('/cart'),
};

// ══════════════════════════════════════════════════════════════
// WISHLIST SERVICES
// ══════════════════════════════════════════════════════════════
export const wishlistService = {
  get:    ()          => api.get('/wishlist'),
  toggle: (productId) => api.post(`/wishlist/${productId}`),
};

// ══════════════════════════════════════════════════════════════
// USER SERVICES
// ══════════════════════════════════════════════════════════════
export const userService = {
  getProfile:     ()       => api.get('/users/profile'),
  updateProfile:  (data)   => api.put('/users/profile', data),
  changePassword: (data)   => api.patch('/users/password', data),
};

export default api;
