export type DocumentType = 'RUC' | 'DNI' | 'OTHER';

export interface Client {
  id: string;
  tenantId: string;
  name: string;
  documentType: DocumentType;
  documentNumber: string;
  phone: string | null;
  email: string | null;
  address: string | null;
  notes: string | null;
  deletedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateClientPayload {
  name: string;
  documentType: DocumentType;
  documentNumber: string;
  phone?: string;
  email?: string;
  address?: string;
  notes?: string;
}

export type UpdateClientPayload = Partial<CreateClientPayload>;
