import axios from 'axios';
import type { AxiosError } from 'axios';
import { useAuthStore } from '../../modules/auth/store/auth-store';

const baseURL = import.meta.env.VITE_API_URL;

if (!baseURL) {
  console.warn('[api-client] VITE_API_URL no está definida en el entorno');
}

export const apiClient = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' },
});

apiClient.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export interface ApiErrorPayload {
  status: number;
  message: string;
  error?: unknown;
}

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ message?: string; error?: unknown }>) => {
    const status = error.response?.status ?? 0;
    const message =
      error.response?.data?.message ??
      error.message ??
      'Error de red desconocido';

    if (status === 401) {
      useAuthStore.getState().logout();
    }

    const payload: ApiErrorPayload = {
      status,
      message,
      error: error.response?.data?.error,
    };
    return Promise.reject(payload);
  },
);
