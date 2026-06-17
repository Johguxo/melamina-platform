import { useEffect, useState, type FormEvent } from 'react';
import { useCreateStaffRole, useUpdateStaffRole } from '../api/staff-api';
import type { StaffRole, CreateStaffRolePayload } from '../types';
import type { ApiErrorPayload } from '../../../shared/api/api-client';

interface Props {
  open: boolean;
  role?: StaffRole | null;
  onClose: () => void;
}

const emptyForm: CreateStaffRolePayload = { name: '', description: '' };

export function StaffRoleFormModal({ open, role, onClose }: Props) {
  const isEdit = !!role;
  const [form, setForm] = useState<CreateStaffRolePayload>(emptyForm);
  const [localError, setLocalError] = useState<string | null>(null);

  const create = useCreateStaffRole();
  const update = useUpdateStaffRole();
  const isPending = create.isPending || update.isPending;

  useEffect(() => {
    if (open) {
      setLocalError(null);
      setForm(
        role
          ? { name: role.name, description: role.description ?? '' }
          : emptyForm,
      );
    }
  }, [open, role]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    if (!form.name.trim()) {
      setLocalError('El nombre es obligatorio');
      return;
    }
    const payload: CreateStaffRolePayload = {
      name: form.name.trim(),
      description: form.description?.trim() || undefined,
    };
    const onSuccess = () => onClose();
    if (isEdit && role) {
      update.mutate({ id: role.id, payload }, { onSuccess });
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
      <div className="bg-white rounded-lg shadow-lg w-full max-w-md">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">
            {isEdit ? 'Editar cargo' : 'Nuevo cargo'}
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
            <label className="block text-sm font-medium text-slate-700 mb-1">Nombre *</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Descripción</label>
            <textarea
              rows={3}
              value={form.description ?? ''}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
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
              {isPending ? 'Guardando...' : isEdit ? 'Guardar cambios' : 'Crear cargo'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
