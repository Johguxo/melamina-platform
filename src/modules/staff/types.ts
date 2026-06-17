export type DocumentType = 'RUC' | 'DNI' | 'OTHER';

export interface StaffRole {
  id: string;
  tenantId: string;
  name: string;
  description: string | null;
  deletedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Staff {
  id: string;
  tenantId: string;
  firstName: string;
  lastName: string;
  documentType: DocumentType;
  documentNumber: string;
  phone: string | null;
  email: string | null;
  roleId: string | null;
  role: StaffRole | null;
  hireDate: string | null;
  hourlyRate: string | null;
  active: boolean;
  notes: string | null;
  deletedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateStaffPayload {
  firstName: string;
  lastName: string;
  documentType: DocumentType;
  documentNumber: string;
  phone?: string;
  email?: string;
  roleId?: string;
  hireDate?: string;
  hourlyRate?: string | number;
  active?: boolean;
  notes?: string;
}

export type UpdateStaffPayload = Partial<CreateStaffPayload>;

export interface CreateStaffRolePayload {
  name: string;
  description?: string;
}

export type UpdateStaffRolePayload = Partial<CreateStaffRolePayload>;
