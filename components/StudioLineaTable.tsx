
import React from 'react';
import { Check, X } from 'lucide-react';
import { StudioLineaRow, TriState } from '../types';

interface StudioLineaTableProps {
  rows: StudioLineaRow[];
  onUpdateRow: (row: StudioLineaRow) => void;
}

export const StudioLineaTable: React.FC<StudioLineaTableProps> = ({ rows, onUpdateRow }) => {
  const nextTriState = (current: TriState): TriState => {
    if (current === true) return 'x';
    if (current === 'x') return null;
    return true;
  };

  const StatusIcon = ({ status }: { status: TriState }) => {
    if (status === true) return <Check className="w-5 h-5 text-gray-900 mx-auto stroke-[3]" />;
    if (status === 'x') return <X className="w-5 h-5 text-red-600 mx-auto stroke-[3]" />;
    return <div className="w-5 h-5 mx-auto" />;
  };

  const handleToggle = (row: StudioLineaRow, field: keyof StudioLineaRow) => {
    onUpdateRow({ ...row, [field]: nextTriState(row[field] as TriState) });
  };

  const handleFieldChange = (row: StudioLineaRow, field: keyof StudioLineaRow, value: string) => {
    onUpdateRow({ ...row, [field]: value });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden h-full flex flex-col font-sans">
       <div className="overflow-auto flex-1 custom-scrollbar">
         <table className="w-full text-sm text-left border-collapse">
           <thead className="text-[10px] text-gray-700 uppercase bg-gray-50 border-b border-gray-200 sticky top-0 z-10 shadow-sm">
             <tr className="divide-x divide-gray-200">
               <th className="px-6 py-4 font-black tracking-widest w-24 bg-gray-100">Folio</th>
               <th className="px-6 py-4 font-black tracking-widest w-48">Cliente</th>
               <th className="px-6 py-4 font-black tracking-widest min-w-[200px]">Proyecto</th>
               <th className="px-4 py-4 font-black tracking-widest text-center w-28">Levant</th>
               <th className="px-4 py-4 font-black tracking-widest text-center w-28">Diseño</th>
               <th className="px-4 py-4 font-black tracking-widest text-center w-28">PPTX</th>
               <th className="px-4 py-4 font-black tracking-widest text-center w-28">COTI</th>
               <th className="px-6 py-4 font-black tracking-widest text-center w-48">Presentación</th>
               <th className="px-4 py-4 font-black tracking-widest text-center w-28">Cobranza</th>
             </tr>
           </thead>
           <tbody className="divide-y divide-gray-100">
             {rows.map((row, index) => (
               <tr key={row.id} className={`${index % 2 === 0 ? 'bg-white' : 'bg-gray-50/30'} hover:bg-gray-50 transition-colors divide-x divide-gray-100`}>
                 <td className="px-6 py-4 font-mono font-black text-[11px] text-gray-900 bg-gray-50/50">{row.folio || '-'}</td>
                 <td className="px-6 py-4 font-bold text-gray-900 uppercase text-xs">{row.cliente}</td>
                 <td className="px-6 py-4 font-medium text-gray-600 uppercase text-[11px] italic">{row.proyecto}</td>
                 <td className="px-4 py-4 text-center cursor-pointer hover:bg-white" onClick={() => handleToggle(row, 'levant')}>
                    <StatusIcon status={row.levant} />
                 </td>
                 <td className="px-4 py-4 text-center cursor-pointer hover:bg-white" onClick={() => handleToggle(row, 'diseno')}>
                    <StatusIcon status={row.diseno} />
                 </td>
                 <td className="px-4 py-4 text-center cursor-pointer hover:bg-white" onClick={() => handleToggle(row, 'pptx')}>
                    <StatusIcon status={row.pptx} />
                 </td>
                 <td className="px-4 py-4 text-center cursor-pointer hover:bg-white" onClick={() => handleToggle(row, 'coti')}>
                    <StatusIcon status={row.coti} />
                 </td>
                 <td className="px-4 py-4 text-center bg-gray-50/20">
                    <input 
                      className="w-full text-center bg-transparent border-none outline-none font-bold text-gray-800 uppercase text-[10px] placeholder:text-gray-200" 
                      value={row.presentacion || ''} 
                      onChange={e=>handleFieldChange(row, 'presentacion', e.target.value)}
                      placeholder="Fecha y Hora..."
                    />
                 </td>
                 <td className="px-4 py-4 text-center cursor-pointer hover:bg-white" onClick={() => handleToggle(row, 'cobranza')}>
                    <StatusIcon status={row.cobranza} />
                 </td>
               </tr>
             ))}
             {rows.length === 0 && (
               <tr><td colSpan={9} className="py-20 text-center text-gray-400 uppercase font-black text-xs tracking-widest italic opacity-30">Sin registros de diseño</td></tr>
             )}
           </tbody>
         </table>
       </div>
    </div>
  );
};
