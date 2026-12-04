import axios, { type InternalAxiosRequestConfig, type AxiosError } from 'axios';
import router from '@/router';
import { API_BASE_URL } from '@/utils/media';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Додавання токену до кожного запиту
api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = localStorage.getItem('token');

  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Глобальна обробка помилок (401 і 403)
api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response) {
      const requestUrl = error.config?.url || '';
      const isAuthRequest = requestUrl.includes('/users/login') || requestUrl.includes('/users/registration');

      if (error.response.status === 401 && !isAuthRequest) {
        console.warn('Неавторизовано. Очищаємо дані...');
        localStorage.removeItem('token');
        localStorage.removeItem('userRole');
        localStorage.removeItem('userEmail');
        localStorage.removeItem('userId');
        window.dispatchEvent(new Event('auth-changed'));
        if (router.currentRoute.value.path !== '/login') {
          router.push('/login');
        }
      }

      if (error.response.status === 403) {
        console.warn('Доступ заборонено (недостатньо прав).');
        if (router.currentRoute.value.path !== '/') {
          router.push('/');
        }
      }
    }
    return Promise.reject(error);
  }
);

export default api;