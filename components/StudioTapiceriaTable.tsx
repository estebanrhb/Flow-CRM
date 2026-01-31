
import React from 'react';
import { Check, X } from 'lucide-react';
import { TapiceriaRow, TriState } from '../types';

interface StudioTapiceriaTableProps {
  rows: TapiceriaRow[];
  onUpdateRow: (row: TapiceriaRow) => void;
}

export const StudioTapiceriaTable: React.FC<StudioTapiceriaTableProps> = ({ rows, onUpdateRow }) => {
  const nextTriState = (current: TriState): TriState => {
    if (current === true) return 'x';
    if (current === 'x') return null;
    return true;
  };

  const StatusIcon = ({ status }: { status: TriState }) => {
    if (status === true) return <Check className="w-5 h-5 text-orange-600 mx-auto stroke-[2.5]" />;
    if (status === 'x') return <X className="w-6 h-6 text-red-600 mx-auto" />;
    return <div className="w-5 h-5 mx-auto" />;
  };

  const handleToggle = (row: TapiceriaRow, field: keyof TapiceriaRow) => {
    onUpdateRow({ ...row, [field]: nextTriState(row[field] as TriState) });
  };

  const handleFieldChange = (row: TapiceriaRow, field: keyof TapiceriaRow, value: string) => {
    onUpdateRow({ ...row, [field]: value });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden h-full flex flex-col">
       <div className="overflow-auto flex-1 custom-scrollbar">
         <table className="w-full text-sm text-left border-collapse">
           <thead className="text-[10px] text-orange-900 uppercase bg-[#FAF3F0] border-b border-orange-200 sticky top-0 z-10 shadow-sm">
             <tr>
               <th className="px-4 py-3 font-black border-r border-orange-200 w-24 bg-[#FAF3F0]">Folio</th>
               <th className="px-4 py-3 font-bold border-r border-orange-200 w-24">Asesor</th>
               <th className="px-4 py-3 font-bold border-r border-orange-200 min-w-[180px]">Cliente</th>
               <th className="px-2 py-3 font-bold border-r border-orange-200 w-20 text-center leading-tight">Levanta miento</th>
               <th className="px-2 py-3 font-bold border-r border-orange-200 w-20 text-center leading-tight">Tela en Fabrica</th>
               <th className="px-2 py-3 font-bold border-r border-orange-200 w-20 text-center leading-tight">Plano Aprov</th>
               <th className="px-2 py-3 font-bold border-r border-orange-200 w-20 text-center leading-tight">Revision Karla</th>
               <th className="px-2 py-3 font-bold border-r border-orange-200 w-20 text-center">Especial</th>
               <th className="px-2 py-3 font-bold border-r border-orange-200 w-20 text-center">Carpi</th>
               <th className="px-4 py-3 font-bold border-r border-orange-200 w-28 text-center leading-tight">Fecha Anticipo</th>
               <th className="px-4 py-3 font-bold border-r border-orange-200 w-28 text-center leading-tight">Fecha Entrega</th>
               <th className="px-4 py-3 font-bold w-28 text-center">ETAPA</th>
             </tr>
           </thead>
           <tbody className="divide-y divide-orange-100">
             {rows.map((row, index) => (
               <tr key={row.id} className={`${index % 2 === 0 ? 'bg-white' : 'bg-[#FAF3F0]/20'} hover:bg-[#FAF3F0] transition-colors`}>
                 <td className="px-4 py-3 font-mono font-black text-[11px] text-orange-900 border-r border-orange-100 bg-orange-50/50">{row.folio || '-'}</td>
                 <td className="px-4 py-3 font-bold text-orange-900 border-r border-orange-100 uppercase text-[10px]">{row.asesor}</td>
                 <td className="px-4 py-3 text-orange-900 border-r border-orange-100 font-bold uppercase">{row.cliente}</td>
                 
                 {['levantamiento', 'telaFabrica', 'planoAprov', 'revisionKarla', 'especial', 'carpi'].map((field, i) => (
                    <td key={i} className="px-2 py-3 text-center border-r border-orange-100 cursor-pointer hover:bg-white" onClick={() => handleToggle(row, field as keyof TapiceriaRow)}>
                        <StatusIcon status={row[field as keyof TapiceriaRow] as TriState} />
                    </td>
                 ))}
                 
                 <td className="px-2 py-3 border-r border-orange-100 text-center">
                    <input type="date" className="text-[10px] w-full bg-transparent border-none outline-none text-orange-800 font-bold" value={row.fechaAnticipo || ''} onChange={(e) => handleFieldChange(row, 'fechaAnticipo', e.target.value)} />
                 </td>
                 <td className="px-2 py-3 border-r border-orange-100 text-center">
                    <input type="date" className="text-[10px] w-full bg-transparent border-none outline-none text-orange-800 font-bold" value={row.fechaEntrega || ''} onChange={(e) => handleFieldChange(row, 'fechaEntrega', e.target.value)} />
                 </td>
                 <td className="px-4 py-3 text-center">
                    <input className="w-full bg-transparent outline-none text-orange-700 italic text-xs text-center font-bold" value={row.etapa || ''} onChange={e=>handleFieldChange(row, 'etapa', e.target.value)} placeholder="..." />
                 </td>
               </tr>
             ))}
             {rows.length === 0 && (
               <tr><td colSpan={12} className="py-20 text-center text-gray-400 uppercase font-black text-xs tracking-widest">Sin registros</td></tr>
             )}
           </tbody>
         </table>
       </div>
    </div>
  );
};
