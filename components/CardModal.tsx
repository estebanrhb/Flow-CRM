
import React, { useState, useMemo } from 'react';
import { Task, Stage, Priority, QuotationFile, Client } from '../types';
import { X, Trash2, Save, Search, User, DollarSign, Paperclip, FileText, Archive } from 'lucide-react';
import { COLUMNS, ADVISORS } from '../constants';

interface CardModalProps {
  mode: 'create' | 'edit';
  task?: Task | null;
  clients: Client[];
  onClose: () => void;
  onSave: (task: Task) => void;
  onDelete: (id: string) => void;
  onArchive?: (id: string) => void;
}

export const CardModal: React.FC<CardModalProps> = ({ mode, task, clients, onClose, onSave, onDelete, onArchive }) => {
  const [formData, setFormData] = useState<Partial<Task>>(
    task || {
      stage: Stage.PROSPECTOS,
      priority: Priority.MEDIUM, 
      amount: undefined,
      title: '', 
      company: '',
      product: '',
      advisor: ADVISORS[0].abbr,
      description: ''
    }
  );

  const [clientSearch, setClientSearch] = useState(task?.company || '');
  const [showSuggestions, setShowSuggestions] = useState(false);

  const filteredClients = useMemo(() => 
    clients.filter(c => `${c.firstName} ${c.lastName}`.toLowerCase().includes(clientSearch.toLowerCase())),
    [clients, clientSearch]
  );

  const isValidClient = useMemo(() => 
    clients.some(c => `${c.firstName} ${c.lastName}` === clientSearch),
    [clients, clientSearch]
  );

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({
          ...formData,
          quotationFile: {
            name: file.name,
            data: reader.result as string,
            type: file.type
          }
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidClient || !formData.product) return;

    const newTask: Task = {
      ...formData as Task,
      company: clientSearch,
      amount: formData.amount || 0,
      title: formData.title || formData.product || 'Nueva Oportunidad',
      id: task?.id || Date.now().toString(),
      createdAt: task?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    onSave(newTask);
  };

  const showArchiveButton = mode === 'edit' && task && [Stage.PROSPECTOS, Stage.COTIZADOS, Stage.EN_LA_MIRA].includes(task.stage);

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-[60] flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col border border-white/20">
        
        <div className="px-8 py-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <div>
              <h2 className="text-xl font-black text-gray-900 uppercase tracking-tight">
                {mode === 'create' ? 'Nuevo Prospecto' : 'Ficha de Negocio'}
              </h2>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">Gestión Comercial</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full text-gray-400"><X className="w-6 h-6" /></button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 overflow-y-auto space-y-6 custom-scrollbar">
          <div className="relative">
              <label className="text-[10px] font-black uppercase text-gray-400 mb-2 block">Cliente Registrado <span className="text-red-500">*</span></label>
              <div className="relative">
                  <Search className={`w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 ${isValidClient ? 'text-blue-600' : 'text-gray-300'}`} />
                  <input 
                      className={`w-full pl-10 pr-4 py-3 bg-gray-50 border-2 rounded-2xl font-black uppercase text-xs outline-none transition-all ${!isValidClient && clientSearch ? 'border-red-200 text-red-500 bg-red-50' : 'border-gray-100 focus:border-gray-900 focus:bg-white'}`}
                      placeholder="Buscar cliente..."
                      value={clientSearch}
                      onChange={e => { setClientSearch(e.target.value); setShowSuggestions(true); }}
                      onFocus={() => setShowSuggestions(true)}
                  />
              </div>
              {showSuggestions && clientSearch && (
                  <div className="absolute top-full left-0 w-full bg-white border shadow-2xl rounded-2xl mt-2 z-50 overflow-hidden">
                      {filteredClients.map(c => (
                          <div 
                              key={c.id} 
                              onClick={() => { setClientSearch(`${c.firstName} ${c.lastName}`); setShowSuggestions(false); }}
                              className="p-4 hover:bg-blue-50 cursor-pointer border-b last:border-0 flex items-center justify-between"
                          >
                              <span className="text-xs font-black text-gray-900 uppercase">{c.firstName} {c.lastName}</span>
                              <User className="w-4 h-4 text-gray-200" />
                          </div>
                      ))}
                      {filteredClients.length === 0 && (
                          <div className="p-6 text-center text-red-400 uppercase font-black text-[10px]">Cliente no existe</div>
                      )}
                  </div>
              )}
          </div>

          <div className="grid grid-cols-2 gap-6">
              <div>
                  <label className="text-[10px] font-black uppercase text-gray-400 mb-2 block">Asesor</label>
                  <select 
                      className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-4 py-3 text-xs font-black uppercase outline-none focus:border-gray-900"
                      value={formData.advisor}
                      onChange={e => setFormData({ ...formData, advisor: e.target.value })}
                  >
                      {ADVISORS.map(a => <option key={a.abbr} value={a.abbr}>{a.name}</option>)}
                  </select>
              </div>
              <div>
                  <label className="text-[10px] font-black uppercase text-gray-400 mb-2 block">Fase Actual</label>
                  <select 
                      className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-4 py-3 text-xs font-black uppercase outline-none focus:border-gray-900"
                      value={formData.stage}
                      onChange={e => setFormData({ ...formData, stage: e.target.value as Stage })}
                  >
                      {COLUMNS.slice(0, 3).map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
                  </select>
              </div>
          </div>

          <div>
              <label className="text-[10px] font-black uppercase text-gray-400 mb-2 block">Producto / Proyecto <span className="text-red-500">*</span></label>
              <input 
                  className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-4 py-3 text-xs font-bold outline-none focus:border-gray-900 focus:bg-white"
                  value={formData.product}
                  onChange={e => setFormData({ ...formData, product: e.target.value })}
              />
          </div>

          <div className="grid grid-cols-2 gap-6">
              <div>
                  <label className="text-[10px] font-black uppercase text-gray-400 mb-2 block">Cotización Estimada ($)</label>
                  <div className="relative">
                      <DollarSign className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input 
                          type="number"
                          className="w-full pl-10 pr-4 py-3 bg-gray-50 border-2 border-gray-100 rounded-2xl font-mono font-bold text-sm outline-none focus:border-blue-600"
                          value={formData.amount || ''}
                          onChange={e => setFormData({ ...formData, amount: Number(e.target.value) })}
                      />
                  </div>
              </div>
              <div>
                  <label className="text-[10px] font-black uppercase text-gray-400 mb-2 block">Adjuntar Cotización (PDF/IMG)</label>
                  <div className="relative">
                    <input 
                      type="file" 
                      id="file-upload" 
                      className="hidden" 
                      onChange={handleFileChange}
                      accept=".pdf,image/*"
                    />
                    <label 
                      htmlFor="file-upload" 
                      className={`flex items-center gap-2 w-full px-4 py-3 border-2 border-dashed rounded-2xl cursor-pointer transition-all ${formData.quotationFile ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-gray-200 text-gray-400 hover:border-gray-400'}`}
                    >
                      {formData.quotationFile ? <FileText className="w-4 h-4" /> : <Paperclip className="w-4 h-4" />}
                      <span className="text-[10px] font-black uppercase truncate">
                        {formData.quotationFile ? formData.quotationFile.name : 'Subir Archivo'}
                      </span>
                    </label>
                  </div>
              </div>
          </div>

          <div>
              <label className="text-[10px] font-black uppercase text-gray-400 mb-2 block">Notas Adicionales</label>
              <textarea 
                className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-4 py-3 text-xs font-medium outline-none focus:border-gray-900 h-24 resize-none"
                value={formData.description || ''}
                onChange={e => setFormData({ ...formData, description: e.target.value })}
                placeholder="Escribe detalles del prospecto..."
              />
          </div>
        </form>

        <div className="px-8 py-6 border-t border-gray-100 bg-gray-50/50 flex justify-between items-center">
          <div className="flex gap-2">
            {mode === 'edit' && (
              <button onClick={() => task && onDelete(task.id)} className="p-3 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-2xl transition-all" title="Eliminar definitivamente"><Trash2 className="w-5 h-5" /></button>
            )}
            {showArchiveButton && (
              <button 
                onClick={() => { if(task && onArchive) onArchive(task.id); onClose(); }} 
                className="p-3 text-gray-400 hover:text-gray-900 hover:bg-gray-200 rounded-2xl transition-all flex items-center gap-2 font-black text-[10px] uppercase"
              >
                <Archive className="w-5 h-5" /> Archivar
              </button>
            )}
          </div>
          <div className="flex gap-4 ml-auto">
            <button onClick={onClose} className="text-xs font-black uppercase text-gray-400 hover:text-gray-900 px-4">Cancelar</button>
            <button 
              onClick={handleSubmit}
              disabled={!isValidClient || !formData.product}
              className="bg-gray-900 text-white px-10 py-4 rounded-full font-black text-xs uppercase shadow-xl disabled:opacity-20 flex items-center gap-2"
            >
              <Save className="w-4 h-4" /> Guardar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
