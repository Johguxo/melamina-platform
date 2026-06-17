import { useState } from 'react';
import { useClients, useDeleteClient } from './api/clients-api';
import { ClientFormModal } from './components/client-form-modal';
import type { Client, DocumentType } from './types';

const DOC_LABEL: Record<DocumentType, string> = {
  RUC: 'RUC',
  DNI: 'DNI',
  OTHER: 'Otro',
};

export default function ClientsPage() {
  const { data: clients, isLoading, isError } = useClients();
  const deleteClient = useDeleteClient();

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Client | null>(null);

  const openCreate = () => {
    setEditing(null);
    setModalOpen(true);
  };

  const openEdit = (client: Client) => {
    setEditing(client);
    setModalOpen(true);
  };

  const handleDelete = (client: Client) => {
    if (window.confirm(`¿Eliminar al cliente "${client.name}"?`)) {
      deleteClient.mutate(client.id);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Clientes</h1>
          <p className="text-sm text-slate-500">Registro y gestión de clientes.</p>
        </div>
        <button
          onClick={openCreate}
          className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700"
        >
          Nuevo cliente
        </button>
      </div>

      {isLoading && <p className="text-sm text-slate-500">Cargando...</p>}
      {isError && <p className="text-sm text-red-600">Error al cargar los clientes.</p>}

      {!isLoading && clients && clients.length === 0 && (
        <div className="bg-white border border-slate-200 rounded-lg p-8 text-center">
          <p className="text-slate-600 mb-3">Aún no tienes clientes registrados.</p>
          <button
            onClick={openCreate}
            className="text-sm font-medium text-indigo-600 hover:underline"
          >
            Crear el primero
          </button>
        </div>
      )}

      {clients && clients.length > 0 && (
        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr className="text-left text-slate-600">
                <th className="px-4 py-2 font-medium">Nombre</th>
                <th className="px-4 py-2 font-medium">Documento</th>
                <th className="px-4 py-2 font-medium">Teléfono</th>
                <th className="px-4 py-2 font-medium">Email</th>
                <th className="px-4 py-2 font-medium text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {clients.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 text-slate-900">{c.name}</td>
                  <td className="px-4 py-3 text-slate-700">
                    <span className="text-xs text-slate-500 mr-1">{DOC_LABEL[c.documentType]}</span>
                    {c.documentNumber}
                  </td>
                  <td className="px-4 py-3 text-slate-700">{c.phone ?? '—'}</td>
                  <td className="px-4 py-3 text-slate-700">{c.email ?? '—'}</td>
                  <td className="px-4 py-3 text-right space-x-3">
                    <button
                      onClick={() => openEdit(c)}
                      className="text-indigo-600 hover:underline text-sm"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => handleDelete(c)}
                      disabled={deleteClient.isPending}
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

      <ClientFormModal
        open={modalOpen}
        client={editing}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
