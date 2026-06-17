import { useMutation } from '@tanstack/react-query';
import { apiClient } from '../../../shared/api/api-client';
import { useAuthStore } from '../store/auth-store';
import type { AuthResponse, LoginPayload, RegisterPayload } from '../types';

interface ApiEnvelope<T> {
  data: T;
  message: string;
  error: string | null;
}

export const useLogin = () =>
  useMutation({
    mutationFn: async (payload: LoginPayload): Promise<AuthResponse> => {
      const res = await apiClient.post<ApiEnvelope<AuthResponse>>('/api/auth/login', payload);
      return res.data.data;
    },
    onSuccess: (result) => {
      useAuthStore.getState().setAuth({
        token: result.token,
        user: result.user,
        accountType: result.accountType,
      });
    },
  });

export const useRegister = () =>
  useMutation({
    mutationFn: async (payload: RegisterPayload): Promise<AuthResponse> => {
      const res = await apiClient.post<ApiEnvelope<AuthResponse>>('/api/auth/register', payload);
      return res.data.data;
    },
    onSuccess: (result) => {
      useAuthStore.getState().setAuth({
        token: result.token,
        user: result.user,
        accountType: result.accountType,
      });
    },
  });
