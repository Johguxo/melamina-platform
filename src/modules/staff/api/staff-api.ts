import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../../../shared/api/api-client';
import type {
  Staff,
  StaffRole,
  CreateStaffPayload,
  UpdateStaffPayload,
  CreateStaffRolePayload,
  UpdateStaffRolePayload,
} from '../types';

interface ApiEnvelope<T> {
  data: T;
  message: string;
  error: string | null;
}

const STAFF_KEY = ['staff'] as const;
const ROLES_KEY = ['staff', 'roles'] as const;

export const useStaff = () =>
  useQuery({
    queryKey: STAFF_KEY,
    queryFn: async (): Promise<Staff[]> => {
      const res = await apiClient.get<ApiEnvelope<Staff[]>>('/api/staff');
      return res.data.data;
    },
  });

export const useCreateStaff = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload: CreateStaffPayload): Promise<Staff> => {
      const res = await apiClient.post<ApiEnvelope<Staff>>('/api/staff', payload);
      return res.data.data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: STAFF_KEY }),
  });
};

export const useUpdateStaff = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      payload,
    }: {
      id: string;
      payload: UpdateStaffPayload;
    }): Promise<Staff> => {
      const res = await apiClient.patch<ApiEnvelope<Staff>>(`/api/staff/${id}`, payload);
      return res.data.data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: STAFF_KEY }),
  });
};

export const useDeleteStaff = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string): Promise<Staff> => {
      const res = await apiClient.delete<ApiEnvelope<Staff>>(`/api/staff/${id}`);
      return res.data.data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: STAFF_KEY }),
  });
};

export const useStaffRoles = () =>
  useQuery({
    queryKey: ROLES_KEY,
    queryFn: async (): Promise<StaffRole[]> => {
      const res = await apiClient.get<ApiEnvelope<StaffRole[]>>('/api/staff/roles');
      return res.data.data;
    },
  });

export const useCreateStaffRole = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload: CreateStaffRolePayload): Promise<StaffRole> => {
      const res = await apiClient.post<ApiEnvelope<StaffRole>>('/api/staff/roles', payload);
      return res.data.data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ROLES_KEY }),
  });
};

export const useUpdateStaffRole = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      payload,
    }: {
      id: string;
      payload: UpdateStaffRolePayload;
    }): Promise<StaffRole> => {
      const res = await apiClient.patch<ApiEnvelope<StaffRole>>(
        `/api/staff/roles/${id}`,
        payload,
      );
      return res.data.data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ROLES_KEY }),
  });
};

export const useDeleteStaffRole = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string): Promise<StaffRole> => {
      const res = await apiClient.delete<ApiEnvelope<StaffRole>>(`/api/staff/roles/${id}`);
      return res.data.data;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ROLES_KEY });
      qc.invalidateQueries({ queryKey: STAFF_KEY });
    },
  });
};
