
import React from 'react';
import { StudioEjecucionRow } from '../types';
import { Rocket, Package, Calendar, User, Archive } from 'lucide-react';

interface StudioEjecucionTableProps {
  rows: StudioEjecucionRow[];
  onUpdateRow: (row: StudioEjecucionRow) => void;
  onArchiveRow: (folio: string) => void;
}

export const StudioEjecucionTable: React.FC<StudioEjecucionTableProps> = ({ rows, onUpdateRow, onArchiveRow }) => {
  const handleFieldChange = (row: StudioEjecucionRow, field: keyof StudioEjecucionRow, value: string) => {
    onUpdateRow({ ...row, [field]: value });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden h-full flex flex-col font-sans">
       <div className="overflow-auto flex-1 custom-scrollbar">
         <table className="w-full text-sm text-left border-collapse">
           <thead className="text-[10px] text-indigo-900 uppercase bg-indigo-50 border-b border-indigo-200 sticky top-0 z-10 shadow-sm">
             <tr>
               <th className="px-6 py-4 font-black tracking-widest w-32 bg-indigo-100/50">Folio</th>
               <th className="px-6 py-4 font-black tracking-widest w-48">Cliente</th>
               <th className="px-6 py-4 font-black tracking-widest w-40">Tipo Proyecto</th>
               <th className="px-6 py-4 font-black tracking-widest min-w-[200px]">Unidades Activas</th>
               <th className="px-6 py-4 font-black tracking-widest w-48 text-center">Estado General</th>
               <th className="px-6 py-4 font-black tracking-widest w-40 text-center">Fecha Entrega</th>
               <th className="px-4 py-4 font-black tracking-widest w-24 text-center">Asesor</th>
               <th className="px-4 py-4 font-black tracking-widest w-24 text-center bg-indigo-100">Archivo</th>
             </tr>
           </thead>
           <tbody className="divide-y divide-gray-100">
             {rows.map((row, index) => (
               <tr key={row.id} className={`${index % 2 === 0 ? 'bg-white' : 'bg-indigo-50/10'} hover:bg-indigo-50/30 transition-colors`}>
                 <td className="px-6 py-4">
                    <span className="bg-gray-900 text-white px-2.5 py-1 rounded font-mono font-black text-[11px] shadow-sm tracking-tight">{row.folio}</span>
                 </td>
                 <td className="px-6 py-4 font-black text-gray-900 uppercase text-xs">
                    <div className="flex items-center gap-2">
                        <User className="w-3 h-3 text-indigo-400" />
                        {row.cliente}
                    </div>
                 </td>
                 <td className="px-6 py-4">
                    <span className="text-[9px] font-black uppercase text-indigo-600 border border-indigo-200 px-2 py-0.5 rounded-full bg-indigo-50">
                        {row.saleType}
                    </span>
                 </td>
                 <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1.5">
                        {row.units.map((u, i) => (
                            <span key={i} className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-tight border border-gray-200 flex items-center gap-1">
                                <Package className="w-2.5 h-2.5" />
                                {u.replace('Studio ', '')}
                            </span>
                        ))}
                    </div>
                 </td>
                 <td className="px-6 py-4">
                    <input 
                      className="w-full text-center bg-indigo-50/50 border-b border-indigo-100 py-1 font-bold text-indigo-900 uppercase text-[10px] outline-none rounded focus:bg-white" 
                      value={row.status || ''} 
                      onChange={e=>handleFieldChange(row, 'status', e.target.value)}
                      placeholder="Estado..."
                    />
                 </td>
                 <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-2 text-gray-500 font-mono text-[10px]">
                        <Calendar className="w-3 h-3" />
                        {row.deliveryDate || '-'}
                    </div>
                 </td>
                 <td className="px-4 py-4 text-center">
                    <span className="text-[10px] font-black text-gray-400 uppercase">{row.asesor}</span>
                 </td>
                 <td className="px-4 py-4 text-center bg-indigo-50/50">
                    <button 
                      onClick={() => onArchiveRow(row.folio)}
                      className="p-2 text-gray-400 hover:text-red-600 hover:bg-white rounded-lg transition-all"
                      title="Archivar Proyecto Completo"
                    >
                      <Archive className="w-4 h-4" />
                    </button>
                 </td>
               </tr>
             ))}
             {rows.length === 0 && (
               <tr><td colSpan={8} className="py-24 text-center text-gray-400 uppercase font-black text-xs tracking-widest italic opacity-30 flex flex-col items-center gap-4">
                  <Rocket className="w-12 h-12 opacity-10" />
                  Sin proyectos complejos en ejecución
               </td></tr>
             )}
           </tbody>
         </table>
       </div>
    </div>
  );
};
