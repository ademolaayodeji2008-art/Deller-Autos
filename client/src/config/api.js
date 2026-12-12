import axios from 'axios';

// Use environment variable for API URL, fallback to relative URLs in production
const API_URL = process.env.REACT_APP_API_URL || '';

console.log('🔗 API URL:', API_URL || '(using relative URLs)');

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
