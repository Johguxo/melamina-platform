import { useEffect, useState, type FormEvent } from 'react';
import { useCreateClient, useUpdateClient } from '../api/clients-api';
import type { Client, CreateClientPayload, DocumentType } from '../types';
import type { ApiErrorPayload } from '../../../shared/api/api-client';

interface Props {
  open: boolean;
  client?: Client | null;
  onClose: () => void;
}

const DOCUMENT_TYPES: { value: DocumentType; label: string }[] = [
  { value: 'RUC', label: 'RUC' },
  { value: 'DNI', label: 'DNI' },
  { value: 'OTHER', label: 'Otro' },
];

const emptyForm: CreateClientPayload = {
  name: '',
  documentType: 'RUC',
  documentNumber: '',
  phone: '',
  email: '',
  address: '',
  notes: '',
};

export function ClientFormModal({ open, client, onClose }: Props) {
  const isEdit = !!client;
  const [form, setForm] = useState<CreateClientPayload>(emptyForm);
  const [localError, setLocalError] = useState<string | null>(null);

  const create = useCreateClient();
  const update = useUpdateClient();
  const isPending = create.isPending || update.isPending;

  useEffect(() => {
    if (open) {
      setLocalError(null);
      setForm(
        client
          ? {
              name: client.name,
              documentType: client.documentType,
              documentNumber: client.documentNumber,
              phone: client.phone ?? '',
              email: client.email ?? '',
              address: client.address ?? '',
              notes: client.notes ?? '',
            }
          : emptyForm,
      );
    }
  }, [open, client]);

  if (!open) return null;

  const setField = <K extends keyof CreateClientPayload>(key: K, value: CreateClientPayload[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    if (!form.name.trim() || !form.documentNumber.trim()) {
      setLocalError('Nombre y documento son obligatorios');
      return;
    }
    const payload: CreateClientPayload = {
      name: form.name.trim(),
      documentType: form.documentType,
      documentNumber: form.documentNumber.trim(),
      phone: form.phone?.trim() || undefined,
      email: form.email?.trim() || undefined,
      address: form.address?.trim() || undefined,
      notes: form.notes?.trim() || undefined,
    };
    const onSuccess = () => onClose();
    if (isEdit && client) {
      update.mutate({ id: client.id, payload }, { onSuccess });
    } else {
      create.mutate(payload, { onSuccess });
    }
  };

  const remoteError =
    (create.isError && create.error) || (update.isError && update.error)
      ? ((create.error ?? update.error) as unknown as ApiErrorPayload).message ?? 'Error'
      : null;
  const errorMessage = localError ?? remoteError;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">
            {isEdit ? 'Editar cliente' : 'Nuevo cliente'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 text-2xl leading-none"
          >
            ×
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Nombre / Razón social *</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setField('name', e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Tipo doc. *</label>
              <select
                value={form.documentType}
                onChange={(e) => setField('documentType', e.target.value as DocumentType)}
                className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                {DOCUMENT_TYPES.map((d) => (
                  <option key={d.value} value={d.value}>{d.label}</option>
                ))}
              </select>
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">Número de documento *</label>
              <input
                type="text"
                required
                value={form.documentNumber}
                onChange={(e) => setField('documentNumber', e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Teléfono</label>
              <input
                type="text"
                value={form.phone ?? ''}
                onChange={(e) => setField('phone', e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
              <input
                type="email"
                value={form.email ?? ''}
                onChange={(e) => setField('email', e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Dirección</label>
            <input
              type="text"
              value={form.address ?? ''}
              onChange={(e) => setField('address', e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Notas</label>
            <textarea
              rows={3}
              value={form.notes ?? ''}
              onChange={(e) => setField('notes', e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {errorMessage && <p className="text-sm text-red-600">{errorMessage}</p>}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isPending}
              className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 disabled:opacity-60"
            >
              {isPending ? 'Guardando...' : isEdit ? 'Guardar cambios' : 'Crear cliente'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
