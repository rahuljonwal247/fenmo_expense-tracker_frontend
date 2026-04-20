import axios from 'axios';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: 'https://fenmo-expense-tracker-backend-emv4.onrender.com',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add idempotency key for POST requests
api.interceptors.request.use(
  (config) => {
    if (config.method === 'post') {
      // Generate a unique idempotency key for each request
      const idempotencyKey = `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      config.headers['X-Idempotency-Key'] = idempotencyKey;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

export default api;
