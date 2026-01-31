
import React, { useState } from 'react';
import { Task, Order, StudioEjecucionRow, OperativeRow, TapizRow, BlindsRow, StudioLineaRow, CarpRow, TapiceriaRow, LambRow } from '../types';
import { RefreshCw, Calendar, DollarSign, Tag, User, Package, Layers, Info } from 'lucide-react';

interface ArchiveViewProps {
  tasks: Task[];
  orders: Order[];
  ejecucionRows: StudioEjecucionRow[];
  tapizRows: TapizRow[];
  blindsRows: BlindsRow[];
  lineaRows: StudioLineaRow[];
  carpRows: CarpRow[];
  tapiceriaRows: TapiceriaRow[];
  lambRows: LambRow[];
  onRestoreTask: (id: string) => void;
  onRestoreOrder: (id: string) => void;
  onRestoreProject: (folio: string) => void;
  onRestoreOperativeRow: (id: string, type: any) => void;
}

type ArchiveTab = 'prospectos' | 'individual' | 'proyectos' | 'ordenes';

export const ArchiveView: React.FC<ArchiveViewProps> = (props) => {
  const [activeTab, setActiveTab] = useState<ArchiveTab>('prospectos');

  const archivedProspects = props.tasks.filter(t => t.archived);
  const archivedOrders = props.orders.filter(o => o.archived);
  const archivedProjects = props.ejecucionRows.filter(r => r.archived);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(amount);
  };

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '-';
    try {
      return new Date(dateStr).toLocaleDateString('es-MX', { day: '2-digit', month: 'short', year: 'numeric' });
    } catch { return dateStr; }
  };

  // Mapeo unificado para ventas individuales archivadas
  const archivedIndividual = [
    ...props.tapizRows.filter(r => r.archived).map(r => ({ 
      ...r, _type: 'studio', _unit: 'Tapiz', _date: r.fechaVenta, _delivery: r.fechaEntrega 
    })),
    ...props.blindsRows.filter(r => r.archived).map(r => ({ 
      ...r, _type: 'blinds', _unit: 'Blinds', _date: r.fechaVenta, _delivery: r.eta 
    })),
    ...props.lineaRows.filter(r => r.archived).map(r => ({ 
      ...r, _type: 'linea', _unit: 'Diseño', _date: '-', _delivery: r.presentacion 
    })),
    ...props.carpRows.filter(r => r.archived).map(r => ({ 
      ...r, _type: 'carpinteria', _unit: 'Carpintería', _date: '-', _delivery: '-' 
    })),
    ...props.tapiceriaRows.filter(r => r.archived).map(r => ({ 
      ...r, _type: 'tapiceria', _unit: 'Tapicería', _date: r.fechaAnticipo, _delivery: r.fechaEntrega 
    })),
    ...props.lambRows.filter(r => r.archived).map(r => ({ 
      ...r, _type: 'lambritech', _unit: 'Lambritech', _date: r.fechaVenta, _delivery: r.instProgr 
    })),
  ];

  const TabButton = ({ id, label }: { id: ArchiveTab, label: string }) => (
    <button 
      onClick={() => setActiveTab(id)}
      className={`px-6 py-3 text-[10px] font-black uppercase tracking-widest transition-all border-b-2 ${activeTab === id ? 'border-gray-900 text-gray-900 bg-gray-50' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
    >
      {label}
    </button>
  );

  const renderOrderItemsSummary = (items: any[]) => {
    if (!items || items.length === 0) return '-';
    return items.map((item, idx) => (
      <div key={idx} className="text-[10px] font-medium text-gray-500 leading-tight">
        • {item.catalog || item.product || item.model || item.proyecto || 'Ítem'} ({item.qty || (item.width ? `${item.width}x${item.height}` : '1')})
      </div>
    ));
  };

  return (
    <div className="h-full flex flex-col bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="bg-white px-6 pt-2 border-b border-gray-100 flex gap-2">
        <TabButton id="prospectos" label="Archivo de Prospectos" />
        <TabButton id="individual" label="Archivo Venta Individual" />
        <TabButton id="proyectos" label="Archivo de Proyectos" />
        <TabButton id="ordenes" label="Archivo de Órdenes" />
      </div>

      <div className="flex-1 overflow-auto custom-scrollbar">
        {activeTab === 'prospectos' && (
          <table className="w-full text-sm text-left border-collapse">
            <thead className="text-[10px] uppercase font-black text-gray-400 bg-gray-50/50 border-b sticky top-0">
              <tr>
                <th className="py-4 px-6">Prospecto / Producto</th>
                <th className="py-4 px-4 text-right">Monto Estimado</th>
                <th className="py-4 px-4 text-center">Prioridad</th>
                <th className="py-4 px-4 text-center">Fecha Registro</th>
                <th className="py-4 px-4 text-center">Asesor</th>
                <th className="py-4 px-6 text-center">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {archivedProspects.map(t => (
                <tr key={t.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-6">
                    <div className="font-bold text-gray-900 uppercase text-xs">{t.company}</div>
                    <div className="text-[10px] font-medium text-gray-400 uppercase tracking-tight">{t.product}</div>
                  </td>
                  <td className="py-4 px-4 text-right font-mono font-bold text-gray-600">
                    {formatCurrency(t.amount)}
                  </td>
                  <td className="py-4 px-4 text-center">
                    <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full ${t.priority === 'Urgente' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-500'}`}>
                      {t.priority}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-center text-gray-500 font-mono text-[10px]">
                    {formatDate(t.createdAt)}
                  </td>
                  <td className="py-4 px-4 text-center font-black text-gray-400 uppercase text-[10px]">
                    {t.advisor}
                  </td>
                  <td className="py-4 px-6 text-center">
                    <button onClick={() => props.onRestoreTask(t.id)} className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg flex items-center gap-2 mx-auto uppercase font-black text-[9px] border border-blue-100 transition-all">
                      <RefreshCw className="w-3 h-3" /> Restaurar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {activeTab === 'individual' && (
          <table className="w-full text-sm text-left border-collapse">
            <thead className="text-[10px] uppercase font-black text-gray-400 bg-gray-50/50 border-b sticky top-0">
              <tr>
                <th className="py-4 px-6">Folio</th>
                <th className="py-4 px-4">Cliente</th>
                <th className="py-4 px-4 text-center">Unidad</th>
                <th className="py-4 px-4 text-center">Fecha Venta</th>
                <th className="py-4 px-4 text-center">Entrega</th>
                <th className="py-4 px-4 text-center">Asesor</th>
                <th className="py-4 px-6 text-center">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {archivedIndividual.map(r => (
                <tr key={r.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-6">
                    <span className="bg-gray-100 text-gray-900 px-2 py-1 rounded font-mono font-black text-[11px] border border-gray-200">
                      {r.folio}
                    </span>
                  </td>
                  <td className="py-4 px-4 font-bold uppercase text-xs text-gray-800">{r.cliente}</td>
                  <td className="py-4 px-4 text-center">
                    <span className="text-[9px] font-black uppercase text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                      {r._unit}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-center text-gray-500 font-mono text-[10px]">{r._date}</td>
                  <td className="py-4 px-4 text-center text-blue-600 font-mono text-[10px]">{r._delivery || '-'}</td>
                  <td className="py-4 px-4 text-center font-black text-gray-400 uppercase text-[10px]">{r.asesor}</td>
                  <td className="py-4 px-6 text-center">
                    <button onClick={() => props.onRestoreOperativeRow(r.id, r._type)} className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg flex items-center gap-2 mx-auto uppercase font-black text-[9px] border border-blue-100">
                      <RefreshCw className="w-3 h-3" /> Restaurar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {activeTab === 'proyectos' && (
          <table className="w-full text-sm text-left border-collapse">
            <thead className="text-[10px] uppercase font-black text-gray-400 bg-gray-50/50 border-b sticky top-0">
              <tr>
                <th className="py-4 px-6">Folio Proyecto</th>
                <th className="py-4 px-4">Cliente</th>
                <th className="py-4 px-4 text-center">Tipo</th>
                <th className="py-4 px-4">Unidades Involucradas</th>
                <th className="py-4 px-4 text-center">Fecha Entrega</th>
                <th className="py-4 px-4 text-center">Asesor</th>
                <th className="py-4 px-6 text-center">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {archivedProjects.map(r => (
                <tr key={r.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-6">
                    <span className="bg-indigo-50 text-indigo-900 px-2 py-1 rounded font-mono font-black text-[11px] border border-indigo-100">
                      {r.folio}
                    </span>
                  </td>
                  <td className="py-4 px-4 font-bold uppercase text-xs text-gray-800">{r.cliente}</td>
                  <td className="py-4 px-4 text-center">
                    <span className="text-[9px] font-black uppercase text-indigo-600 border border-indigo-200 px-2 py-0.5 rounded-full bg-indigo-50">
                      {r.saleType}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex flex-wrap gap-1">
                      {r.units.map((u, i) => (
                        <span key={i} className="text-[8px] font-black uppercase text-gray-400 bg-gray-50 px-1.5 py-0.5 rounded border border-gray-100">
                          {u.replace('Studio ', '')}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="py-4 px-4 text-center text-gray-500 font-mono text-[10px]">{r.deliveryDate}</td>
                  <td className="py-4 px-4 text-center font-black text-gray-400 uppercase text-[10px]">{r.asesor}</td>
                  <td className="py-4 px-6 text-center">
                    <button onClick={() => props.onRestoreProject(r.folio)} className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg flex items-center gap-2 mx-auto uppercase font-black text-[9px] border border-blue-100">
                      <RefreshCw className="w-3 h-3" /> Restaurar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {activeTab === 'ordenes' && (
          <table className="w-full text-sm text-left border-collapse">
            <thead className="text-[10px] uppercase font-black text-gray-400 bg-gray-50/50 border-b sticky top-0">
              <tr>
                <th className="py-4 px-6">Folio</th>
                <th className="py-4 px-4">Cliente</th>
                <th className="py-4 px-4 text-center">Unidad</th>
                <th className="py-4 px-6">Ítems Solicitados</th>
                <th className="py-4 px-4 text-center">Fecha Orden</th>
                <th className="py-4 px-4 text-center">Entrega</th>
                <th className="py-4 px-6 text-center">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {archivedOrders.map(o => (
                <tr key={o.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-6">
                    <span className="bg-gray-900 text-white px-2.5 py-1 rounded font-mono font-black text-[11px] shadow-sm">
                      {o.folio}
                    </span>
                  </td>
                  <td className="py-4 px-4 font-bold uppercase text-xs text-gray-800">{o.clientName}</td>
                  <td className="py-4 px-4 text-center">
                    <span className="text-[9px] font-black uppercase text-blue-600 bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                      {o.businessUnit.replace('Studio ', '')}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="max-h-20 overflow-y-auto custom-scrollbar">
                      {renderOrderItemsSummary(o.items)}
                    </div>
                  </td>
                  <td className="py-4 px-4 text-center text-gray-400 font-mono text-[10px]">{o.date}</td>
                  <td className="py-4 px-4 text-center text-indigo-600 font-mono text-[11px] font-bold">{o.deliveryDate || '-'}</td>
                  <td className="py-4 px-6 text-center">
                    <button onClick={() => props.onRestoreOrder(o.id)} className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg flex items-center gap-2 mx-auto uppercase font-black text-[9px] border border-blue-100">
                      <RefreshCw className="w-3 h-3" /> Restaurar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        
        {/* Empty States unificados */}
        {((activeTab === 'prospectos' && archivedProspects.length === 0) ||
          (activeTab === 'individual' && archivedIndividual.length === 0) ||
          (activeTab === 'proyectos' && archivedProjects.length === 0) ||
          (activeTab === 'ordenes' && archivedOrders.length === 0)) && (
          <div className="py-32 flex flex-col items-center justify-center text-gray-300 gap-4">
             <Layers className="w-12 h-12 opacity-20" />
             <p className="uppercase font-black text-xs tracking-widest opacity-40">No hay registros en este archivo</p>
          </div>
        )}
      </div>
    </div>
  );
};
