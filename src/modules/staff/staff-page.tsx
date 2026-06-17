import { useState } from 'react';
import {
  useStaff,
  useDeleteStaff,
  useStaffRoles,
  useDeleteStaffRole,
} from './api/staff-api';
import { StaffFormModal } from './components/staff-form-modal';
import { StaffRoleFormModal } from './components/staff-role-form-modal';
import type { Staff, StaffRole, DocumentType } from './types';

const DOC_LABEL: Record<DocumentType, string> = {
  RUC: 'RUC',
  DNI: 'DNI',
  OTHER: 'Otro',
};

type Tab = 'list' | 'config';

export default function StaffPage() {
  const [tab, setTab] = useState<Tab>('list');

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-slate-900">Personal de Servicio</h1>
        <p className="text-sm text-slate-500">
          Gestión de trabajadores y cargos operativos.
        </p>
      </div>

      <div className="border-b border-slate-200 mb-6">
        <nav className="flex gap-6 -mb-px">
          <button
            type="button"
            onClick={() => setTab('list')}
            className={`px-1 py-3 text-sm font-medium border-b-2 transition-colors ${
              tab === 'list'
                ? 'border-indigo-600 text-indigo-700'
                : 'border-transparent text-slate-500 hover:text-slate-700'
            }`}
          >
            Listado
          </button>
          <button
            type="button"
            onClick={() => setTab('config')}
            className={`px-1 py-3 text-sm font-medium border-b-2 transition-colors ${
              tab === 'config'
                ? 'border-indigo-600 text-indigo-700'
                : 'border-transparent text-slate-500 hover:text-slate-700'
            }`}
          >
            Configuración
          </button>
        </nav>
      </div>

      {tab === 'list' ? <StaffListTab /> : <StaffConfigTab />}
    </div>
  );
}

function StaffListTab() {
  const { data: staff, isLoading, isError } = useStaff();
  const deleteStaff = useDeleteStaff();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Staff | null>(null);

  const openCreate = () => {
    setEditing(null);
    setModalOpen(true);
  };

  const openEdit = (s: Staff) => {
    setEditing(s);
    setModalOpen(true);
  };

  const handleDelete = (s: Staff) => {
    if (window.confirm(`¿Eliminar a "${s.firstName} ${s.lastName}"?`)) {
      deleteStaff.mutate(s.id);
    }
  };

  return (
    <div>
      <div className="flex justify-end mb-4">
        <button
          onClick={openCreate}
          className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700"
        >
          Nuevo personal
        </button>
      </div>

      {isLoading && <p className="text-sm text-slate-500">Cargando...</p>}
      {isError && <p className="text-sm text-red-600">Error al cargar el personal.</p>}

      {!isLoading && staff && staff.length === 0 && (
        <div className="bg-white border border-slate-200 rounded-lg p-8 text-center">
          <p className="text-slate-600 mb-3">Aún no tienes personal registrado.</p>
          <button
            onClick={openCreate}
            className="text-sm font-medium text-indigo-600 hover:underline"
          >
            Crear el primero
          </button>
        </div>
      )}

      {staff && staff.length > 0 && (
        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr className="text-left text-slate-600">
                <th className="px-4 py-2 font-medium">Nombre</th>
                <th className="px-4 py-2 font-medium">Documento</th>
                <th className="px-4 py-2 font-medium">Cargo</th>
                <th className="px-4 py-2 font-medium">Teléfono</th>
                <th className="px-4 py-2 font-medium">Estado</th>
                <th className="px-4 py-2 font-medium text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {staff.map((s) => (
                <tr key={s.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 text-slate-900">
                    {s.firstName} {s.lastName}
                  </td>
                  <td className="px-4 py-3 text-slate-700">
                    <span className="text-xs text-slate-500 mr-1">
                      {DOC_LABEL[s.documentType]}
                    </span>
                    {s.documentNumber}
                  </td>
                  <td className="px-4 py-3 text-slate-700">{s.role?.name ?? '—'}</td>
                  <td className="px-4 py-3 text-slate-700">{s.phone ?? '—'}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                        s.active
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {s.active ? 'Activo' : 'Inactivo'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right space-x-3">
                    <button
                      onClick={() => openEdit(s)}
                      className="text-indigo-600 hover:underline text-sm"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => handleDelete(s)}
                      disabled={deleteStaff.isPending}
                      className="text-red-600 hover:underline text-sm disabled:opacity-60"
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <StaffFormModal
        open={modalOpen}
        staff={editing}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}

function StaffConfigTab() {
  const { data: roles, isLoading, isError } = useStaffRoles();
  const deleteRole = useDeleteStaffRole();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<StaffRole | null>(null);

  const openCreate = () => {
    setEditing(null);
    setModalOpen(true);
  };

  const openEdit = (r: StaffRole) => {
    setEditing(r);
    setModalOpen(true);
  };

  const handleDelete = (r: StaffRole) => {
    if (window.confirm(`¿Eliminar el cargo "${r.name}"?`)) {
      deleteRole.mutate(r.id);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-base font-semibold text-slate-900">Cargos</h2>
          <p className="text-sm text-slate-500">
            Define los puestos operativos disponibles para tu personal.
          </p>
        </div>
        <button
          onClick={openCreate}
          className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700"
        >
          Nuevo cargo
        </button>
      </div>

      {isLoading && <p className="text-sm text-slate-500">Cargando...</p>}
      {isError && <p className="text-sm text-red-600">Error al cargar los cargos.</p>}

      {!isLoading && roles && roles.length === 0 && (
        <div className="bg-white border border-slate-200 rounded-lg p-8 text-center">
          <p className="text-slate-600 mb-3">Aún no has creado cargos.</p>
          <button
            onClick={openCreate}
            className="text-sm font-medium text-indigo-600 hover:underline"
          >
            Crear el primero
          </button>
        </div>
      )}

      {roles && roles.length > 0 && (
        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr className="text-left text-slate-600">
                <th className="px-4 py-2 font-medium">Nombre</th>
                <th className="px-4 py-2 font-medium">Descripción</th>
                <th className="px-4 py-2 font-medium text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {roles.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 text-slate-900">{r.name}</td>
                  <td className="px-4 py-3 text-slate-700">{r.description ?? '—'}</td>
                  <td className="px-4 py-3 text-right space-x-3">
                    <button
                      onClick={() => openEdit(r)}
                      className="text-indigo-600 hover:underline text-sm"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => handleDelete(r)}
                      disabled={deleteRole.isPending}
                      className="text-red-600 hover:underline text-sm disabled:opacity-60"
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <StaffRoleFormModal
        open={modalOpen}
        role={editing}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
