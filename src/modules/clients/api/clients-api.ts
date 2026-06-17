import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../../../shared/api/api-client';
import type { Client, CreateClientPayload, UpdateClientPayload } from '../types';

interface ApiEnvelope<T> {
  data: T;
  message: string;
  error: string | null;
}

const KEY = ['clients'] as const;

export const useClients = () =>
  useQuery({
    queryKey: KEY,
    queryFn: async (): Promise<Client[]> => {
      const res = await apiClient.get<ApiEnvelope<Client[]>>('/api/clients');
      return res.data.data;
    },
  });

export const useCreateClient = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload: CreateClientPayload): Promise<Client> => {
      const res = await apiClient.post<ApiEnvelope<Client>>('/api/clients', payload);
      return res.data.data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: KEY }),
  });
};

export const useUpdateClient = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      payload,
    }: {
      id: string;
      payload: UpdateClientPayload;
    }): Promise<Client> => {
      const res = await apiClient.patch<ApiEnvelope<Client>>(`/api/clients/${id}`, payload);
      return res.data.data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: KEY }),
  });
};

export const useDeleteClient = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string): Promise<Client> => {
      const res = await apiClient.delete<ApiEnvelope<Client>>(`/api/clients/${id}`);
      return res.data.data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: KEY }),
  });
};
