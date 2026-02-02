// utils/axiosInstance.js
import axios from 'axios';

// Create an Axios instance
const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_APP_API_URL
});

// Request Interceptor
axiosInstance.interceptors.request.use(
  (config) => {
    // Get the token from localStorage
    const token = localStorage.getItem('token');

    // Check if the request is for sign-in or sign-up
    const isAuthEndpoint = config.url === '/auth/signin';

    if (token && !isAuthEndpoint) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    // Handle request errors
    return Promise.reject(error);
  }
);

// Response Interceptor
axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Handle specific status codes
    if (error.response) {
      if (error.response.status === 403) {
        localStorage.clear();
        window.location.href = '/login'; // Redirect to the login page
        console.error('Unauthorized access - redirecting to login');
      }
    }
    // Handle other errors
    return Promise.reject(error);
  }
);

export default axiosInstance;
