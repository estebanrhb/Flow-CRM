
import React from 'react';
import { Check, X, Archive } from 'lucide-react';
import { BlindsRow, TriState } from '../types';

interface StudioBlindsTableProps {
  rows: BlindsRow[];
  onUpdateRow: (row: BlindsRow) => void;
  onArchiveRow?: (id: string) => void;
}

export const StudioBlindsTable: React.FC<StudioBlindsTableProps> = ({ rows, onUpdateRow, onArchiveRow }) => {
  const nextTriState = (current: TriState): TriState => {
    if (current === true) return 'x';
    if (current === 'x') return null;
    return true;
  };

  const StatusIcon = ({ status }: { status: TriState }) => {
    if (status === true) return <Check className="w-5 h-5 text-pink-600 mx-auto stroke-[3]" />;
    if (status === 'x') return <X className="w-5 h-5 text-red-600 mx-auto stroke-[3]" />;
    return <div className="w-5 h-5 mx-auto" />;
  };

  const handleToggle = (row: BlindsRow, field: keyof BlindsRow) => {
    onUpdateRow({ ...row, [field]: nextTriState(row[field] as TriState) });
  };

  const handleFieldChange = (row: BlindsRow, field: keyof BlindsRow, value: string) => {
    onUpdateRow({ ...row, [field]: value });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden h-full flex flex-col">
       <div className="overflow-auto flex-1 custom-scrollbar">
         <table className="w-full text-sm text-left border-collapse">
           <thead className="text-[10px] text-gray-700 uppercase bg-gray-50 border-b border-gray-200 sticky top-0 z-10 shadow-sm">
             <tr>
               <th className="px-4 py-3 font-black border-r border-gray-200 w-24 bg-gray-100">Folio</th>
               <th className="px-4 py-3 font-bold border-r border-gray-200 w-20">Asesor</th>
               <th className="px-4 py-3 font-bold border-r border-gray-200 min-w-[150px]">Cliente</th>
               <th className="px-4 py-3 font-bold border-r border-gray-200 w-24 text-center">Fecha Venta</th>
               <th className="px-4 py-3 font-bold border-r border-gray-200 w-20 text-center">Prod</th>
               <th className="px-4 py-3 font-bold border-r border-gray-200 w-24 text-center">Levantamiento</th>
               <th className="px-4 py-3 font-bold border-r border-gray-200 w-24 text-center">Orden Cerrada</th>
               <th className="px-4 py-3 font-bold border-r border-gray-200 w-24 text-center text-red-600">ETA</th>
               <th className="px-4 py-3 font-bold border-r border-gray-200 w-24 text-center text-red-600">Inst. Prog.</th>
               <th className="px-4 py-3 font-bold border-r border-gray-200 w-24 text-center text-red-600">Plan Chada</th>
               <th className="px-4 py-3 font-bold border-r border-gray-200 w-16 text-center">Specs</th>
               <th className="px-4 py-3 font-bold border-r border-gray-200 w-16 text-center">Rec.</th>
               <th className="px-4 py-3 font-bold border-r border-gray-200 w-20 text-center">Cobranza</th>
               <th className="px-4 py-3 font-black w-20 text-center bg-gray-100">Archivo</th>
             </tr>
           </thead>
           <tbody className="divide-y divide-gray-100">
             {rows.map((row, index) => (
               <tr key={row.id} className={`${index % 2 === 0 ? 'bg-white' : 'bg-pink-50/10'} hover:bg-pink-50 transition-colors`}>
                 <td className="px-4 py-3 font-mono font-black text-[11px] text-gray-900 border-r border-gray-100 bg-gray-50/50">{row.folio || '-'}</td>
                 <td className="px-4 py-3 font-bold text-pink-700 border-r border-gray-100 uppercase text-[10px]">{row.asesor}</td>
                 <td className="px-4 py-3 text-pink-900 border-r border-gray-100 font-bold uppercase">{row.cliente}</td>
                 <td className="px-4 py-3 text-gray-400 border-r border-gray-100 text-center font-mono text-[10px]">{row.fechaVenta}</td>
                 <td className="px-4 py-3 border-r border-gray-100 text-center">
                    <input className="w-full text-center bg-transparent outline-none font-bold text-pink-800" value={row.prod} onChange={e=>handleFieldChange(row, 'prod', e.target.value)} />
                 </td>
                 <td className="px-4 py-3 text-center border-r border-gray-100 cursor-pointer hover:bg-white" onClick={() => handleToggle(row, 'levantamiento')}>
                    <StatusIcon status={row.levantamiento} />
                 </td>
                 <td className="px-4 py-3 text-center border-r border-gray-100 cursor-pointer hover:bg-white" onClick={() => handleToggle(row, 'ordenCerrada')}>
                    <StatusIcon status={row.ordenCerrada} />
                 </td>
                 <td className="px-2 py-3 text-center border-r border-gray-100 relative group/date">
                    <input type="date" className="text-[10px] w-full bg-transparent border-none outline-none text-red-600 font-black appearance-none" value={row.eta || ''} onChange={(e) => handleFieldChange(row, 'eta', e.target.value)} />
                 </td>
                 <td className="px-2 py-3 text-center border-r border-gray-100 relative group/date">
                    <input type="date" className="text-[10px] w-full bg-transparent border-none outline-none text-red-600 font-black appearance-none" value={row.instProg || ''} onChange={(e) => handleFieldChange(row, 'instProg', e.target.value)} />
                 </td>
                 <td className="px-2 py-3 text-center border-r border-gray-100 relative group/date">
                    <input type="date" className="text-[10px] w-full bg-transparent border-none outline-none text-red-600 font-black appearance-none" value={row.planchada || ''} onChange={(e) => handleFieldChange(row, 'planchada', e.target.value)} />
                 </td>
                 <td className="px-4 py-3 text-center border-r border-gray-100 cursor-pointer hover:bg-white" onClick={() => handleToggle(row, 'specs')}>
                    <StatusIcon status={row.specs} />
                 </td>
                 <td className="px-4 py-3 text-center border-r border-gray-100 cursor-pointer hover:bg-white" onClick={() => handleToggle(row, 'rec')}>
                    <StatusIcon status={row.rec} />
                 </td>
                 <td className="px-4 py-3 text-center border-r border-gray-100 cursor-pointer hover:bg-white" onClick={() => handleToggle(row, 'cobranza')}>
                    <StatusIcon status={row.cobranza} />
                 </td>
                 <td className="px-4 py-3 text-center bg-gray-50/50">
                    <button 
                      onClick={() => onArchiveRow && onArchiveRow(row.id)}
                      className="p-2 text-gray-400 hover:text-red-600 hover:bg-white rounded-lg transition-all"
                    >
                      <Archive className="w-4 h-4" />
                    </button>
                 </td>
               </tr>
             ))}
             {rows.length === 0 && (
                 <tr>
                     <td colSpan={14} className="py-20 text-center text-gray-400 uppercase font-black text-xs tracking-widest">Sin registros</td>
                 </tr>
             )}
           </tbody>
         </table>
       </div>
    </div>
  );
};
