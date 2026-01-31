import React, { useState } from 'react';
import { Client } from '../types';
import { Plus, Edit2, Search } from 'lucide-react';
import { ClientModal } from './ClientModal';

interface ClientsTableProps {
  clients: Client[];
  onAddClient: (client: Client) => void;
  onUpdateClient: (client: Client) => void;
}

export const ClientsTable: React.FC<ClientsTableProps> = ({ clients, onAddClient, onUpdateClient }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingClient, setEditingClient] = useState<Client | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const handleEdit = (client: Client) => {
    setEditingClient(client);
    setIsModalOpen(true);
  };

  const handleAdd = () => {
    setEditingClient(null);
    setIsModalOpen(true);
  };

  const handleSave = (client: Client) => {
    if (editingClient) {
      onUpdateClient(client);
    } else {
      onAddClient(client);
    }
    setIsModalOpen(false);
  };

  const filteredClients = clients.filter(c => 
    c.firstName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.projects.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      {/* Header Actions */}
      <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-gray-50/50">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input 
            type="text" 
            placeholder="Buscar por nombre o proyecto..." 
            className="pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none w-72 transition-all shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button 
          onClick={handleAdd}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium shadow-sm transition-all active:scale-95"
        >
          <Plus className="w-4 h-4" />
          Agregar Cliente
        </button>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-auto custom-scrollbar">
        <table className="w-full text-sm text-left border-collapse">
          <thead className="text-xs text-gray-700 uppercase bg-gray-100 border-b border-gray-200 sticky top-0 z-10">
            <tr>
              <th className="px-6 py-4 font-bold tracking-wider">Nombre Completo</th>
              <th className="px-6 py-4 font-bold tracking-wider">Contacto</th>
              <th className="px-6 py-4 font-bold tracking-wider">Direcciones</th>
              <th className="px-6 py-4 font-bold tracking-wider w-1/4">Proyectos</th>
              <th className="px-4 py-4 font-bold tracking-wider text-center w-24">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredClients.map((client, index) => (
              <tr key={client.id} className={`${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-blue-50/30 transition-colors`}>
                <td className="px-6 py-4">
                  <div className="font-bold text-gray-900">{client.firstName} {client.lastName}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-col gap-1">
                    {client.mobile && <span className="text-gray-600"><span className="font-semibold text-xs text-gray-400 uppercase mr-1">Cel:</span>{client.mobile}</span>}
                    {client.phone && <span className="text-gray-600"><span className="font-semibold text-xs text-gray-400 uppercase mr-1">Tel:</span>{client.phone}</span>}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-col gap-2 text-xs">
                    {client.addressHome && (
                      <div className="flex gap-2 items-start">
                         <span className="font-bold text-blue-600 uppercase w-8 shrink-0">Casa:</span>
                         <span className="text-gray-600">{client.addressHome}</span>
                      </div>
                    )}
                    {client.addressOffice && (
                      <div className="flex gap-2 items-start">
                         <span className="font-bold text-gray-500 uppercase w-8 shrink-0">Ofic:</span>
                         <span className="text-gray-600">{client.addressOffice}</span>
                      </div>
                    )}
                    {client.addressOther && (
                      <div className="flex gap-2 items-start">
                         <span className="font-bold text-gray-400 uppercase w-8 shrink-0">Otra:</span>
                         <span className="text-gray-600">{client.addressOther}</span>
                      </div>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <p className="text-gray-600 line-clamp-2" title={client.projects}>{client.projects || '-'}</p>
                </td>
                <td className="px-4 py-4 text-center">
                  <button 
                    onClick={() => handleEdit(client)}
                    className="p-2 text-blue-600 hover:bg-blue-100 rounded-full transition-colors"
                    title="Editar Cliente"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
            {filteredClients.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-gray-400">
                  No se encontraron clientes.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <ClientModal
          client={editingClient}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSave}
        />
      )}
    </div>
  );
};