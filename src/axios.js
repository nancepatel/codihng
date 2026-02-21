import axios from 'axios';
import router from './routes';
import { useToast } from 'vue-toastification';
const toast = useToast();

const API_BASE_URL = process.env.VUE_APP_API_URL;

// Create a new Axios instance
const api = axios.create({
  baseURL: API_BASE_URL, // Set your API base URL
  headers: {
    'Content-Type': 'application/json',
    // Add any other default headers here, like an Authorization header
  },
});

// Optional: Add request and response interceptors
api.interceptors.request.use(
  (config) => {

    // Modify request config, auth token from localStorage
    const token = localStorage.getItem('token');
    
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    toast.error(error);
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Handle specific error codes globally
    if (error.response.status === 401) {
      // e.g., redirect to login page
      router.push('/logout')
      // console.log('Unauthorized, redirecting to login...');
      toast.error('Unauthorized, redirecting to login...');
    }
    return Promise.reject(error);
  }
);
export default api;
