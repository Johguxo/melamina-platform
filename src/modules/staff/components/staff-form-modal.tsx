import { useEffect, useState, type FormEvent } from 'react';
import { useCreateStaff, useUpdateStaff, useStaffRoles } from '../api/staff-api';
import type { Staff, CreateStaffPayload, DocumentType } from '../types';
import type { ApiErrorPayload } from '../../../shared/api/api-client';

interface Props {
  open: boolean;
  staff?: Staff | null;
  onClose: () => void;
}

const DOCUMENT_TYPES: { value: DocumentType; label: string }[] = [
  { value: 'DNI', label: 'DNI' },
  { value: 'RUC', label: 'RUC' },
  { value: 'OTHER', label: 'Otro' },
];

const emptyForm: CreateStaffPayload = {
  firstName: '',
  lastName: '',
  documentType: 'DNI',
  documentNumber: '',
  phone: '',
  email: '',
  roleId: '',
  hireDate: '',
  hourlyRate: '',
  active: true,
  notes: '',
};

export function StaffFormModal({ open, staff, onClose }: Props) {
  const isEdit = !!staff;
  const [form, setForm] = useState<CreateStaffPayload>(emptyForm);
  const [localError, setLocalError] = useState<string | null>(null);

  const { data: roles } = useStaffRoles();
  const create = useCreateStaff();
  const update = useUpdateStaff();
  const isPending = create.isPending || update.isPending;

  useEffect(() => {
    if (open) {
      setLocalError(null);
      setForm(
        staff
          ? {
              firstName: staff.firstName,
              lastName: staff.lastName,
              documentType: staff.documentType,
              documentNumber: staff.documentNumber,
              phone: staff.phone ?? '',
              email: staff.email ?? '',
              roleId: staff.roleId ?? '',
              hireDate: staff.hireDate ? staff.hireDate.slice(0, 10) : '',
              hourlyRate: staff.hourlyRate ?? '',
              active: staff.active,
              notes: staff.notes ?? '',
            }
          : emptyForm,
      );
    }
  }, [open, staff]);

  if (!open) return null;

  const setField = <K extends keyof CreateStaffPayload>(key: K, value: CreateStaffPayload[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    if (!form.firstName.trim() || !form.lastName.trim() || !form.documentNumber.trim()) {
      setLocalError('Nombre, apellido y documento son obligatorios');
      return;
    }
    const payload: CreateStaffPayload = {
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      documentType: form.documentType,
      documentNumber: form.documentNumber.trim(),
      phone: form.phone?.trim() || undefined,
      email: form.email?.trim() || undefined,
      roleId: form.roleId?.trim() || undefined,
      hireDate: form.hireDate?.trim() || undefined,
      hourlyRate:
        form.hourlyRate === '' || form.hourlyRate === undefined ? undefined : form.hourlyRate,
      active: form.active,
      notes: form.notes?.trim() || undefined,
    };
    const onSuccess = () => onClose();
    if (isEdit && staff) {
      update.mutate({ id: staff.id, payload }, { onSuccess });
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
            {isEdit ? 'Editar personal' : 'Nuevo personal'}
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
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Nombres *</label>
              <input
                type="text"
                required
                value={form.firstName}
                onChange={(e) => setField('firstName', e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Apellidos *</label>
              <input
                type="text"
                required
                value={form.lastName}
                onChange={(e) => setField('lastName', e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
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
              <label className="block text-sm font-medium text-slate-700 mb-1">N° documento *</label>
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
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Cargo</label>
              <select
                value={form.roleId ?? ''}
                onChange={(e) => setField('roleId', e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="">— Sin cargo —</option>
                {roles?.map((r) => (
                  <option key={r.id} value={r.id}>{r.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Fecha ingreso</label>
              <input
                type="date"
                value={form.hireDate ?? ''}
                onChange={(e) => setField('hireDate', e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Tarifa/hora</label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={form.hourlyRate ?? ''}
                onChange={(e) => setField('hourlyRate', e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <input
              id="staff-active"
              type="checkbox"
              checked={!!form.active}
              onChange={(e) => setField('active', e.target.checked)}
              className="rounded border-slate-300"
            />
            <label htmlFor="staff-active" className="text-sm text-slate-700">Activo</label>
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
              {isPending ? 'Guardando...' : isEdit ? 'Guardar cambios' : 'Crear personal'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
