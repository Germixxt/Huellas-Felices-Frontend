import axios from 'axios';

const obtenerBaseUrl = () => {
  try {
    if (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_URL) {
      return import.meta.env.VITE_API_URL;
    }
  } catch {
    // Fallback para entornos de test
  }
  return 'http://localhost:8080/api/v1';
};

export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'hf_access_token',
  REFRESH_TOKEN: 'hf_refresh_token',
  USER: 'hf_user',
  CART: 'hf_cart',
};

const api = axios.create({
  baseURL: obtenerBaseUrl(),
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

// Interceptor de petición: adjunta automáticamente Authorization: Bearer <accessToken>
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

export const limpiarSesionStorage = () => {
  localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
  localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
  localStorage.removeItem(STORAGE_KEYS.USER);
};

// Interceptor de respuesta: maneja 401 intentando refresh automático con refreshToken
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (!error.response || error.response.status !== 401 || !originalRequest) {
      return Promise.reject(error);
    }

    // Evitar bucle infinito si el fallo 401 ocurre en login, registro o refresh
    const url = originalRequest.url || '';
    if (url.includes('/auth/login') || url.includes('/auth/registro') || url.includes('/auth/refresh')) {
      return Promise.reject(error);
    }

    if (originalRequest._retry) {
      limpiarSesionStorage();
      return Promise.reject(error);
    }

    const refreshToken = localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN);
    if (!refreshToken) {
      limpiarSesionStorage();
      if (typeof window !== 'undefined' && window.location && !window.location.pathname.includes('/login')) {
        window.dispatchEvent(new CustomEvent('hf:sesion-expirada'));
      }
      return Promise.reject(error);
    }

    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        failedQueue.push({ resolve, reject });
      })
        .then((nuevoToken) => {
          originalRequest.headers = originalRequest.headers || {};
          originalRequest.headers.Authorization = `Bearer ${nuevoToken}`;
          return api(originalRequest);
        })
        .catch((err) => Promise.reject(err));
    }

    originalRequest._retry = true;
    isRefreshing = true;

    try {
      const refreshResponse = await axios.post(
        `${api.defaults.baseURL}/auth/refresh`,
        { refreshToken },
        { headers: { 'Content-Type': 'application/json' } }
      );

      const { accessToken: nuevoAccess, refreshToken: nuevoRefresh, usuario } = refreshResponse.data;
      localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, nuevoAccess);
      if (nuevoRefresh) {
        localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, nuevoRefresh);
      }
      if (usuario) {
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(usuario));
      }

      processQueue(null, nuevoAccess);
      originalRequest.headers = originalRequest.headers || {};
      originalRequest.headers.Authorization = `Bearer ${nuevoAccess}`;
      return api(originalRequest);
    } catch (refreshError) {
      processQueue(refreshError, null);
      limpiarSesionStorage();
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('hf:sesion-expirada'));
        if (window.location && !window.location.pathname.includes('/login') && !window.__KARMA_TEST__) {
          window.location.href = '/login';
        }
      }
      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }
  }
);

export default api;
