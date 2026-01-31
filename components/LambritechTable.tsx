
import React from 'react';
import { Check, X } from 'lucide-react';
import { LambRow, TriState } from '../types';

interface LambritechTableProps {
  rows: LambRow[];
  onUpdateRow: (row: LambRow) => void;
}

export const LambritechTable: React.FC<LambritechTableProps> = ({ rows, onUpdateRow }) => {
  const nextTriState = (current: TriState): TriState => {
    if (current === true) return 'x';
    if (current === 'x') return null;
    return true;
  };

  const StatusIcon = ({ status }: { status: TriState }) => {
    if (status === true) return <Check className="w-6 h-6 text-purple-600 mx-auto stroke-[3]" />;
    if (status === 'x') return <X className="w-6 h-6 text-red-600 mx-auto" />;
    return <div className="w-6 h-6 mx-auto" />;
  };

  const handleToggle = (row: LambRow, field: keyof LambRow) => {
    onUpdateRow({ ...row, [field]: nextTriState(row[field] as TriState) });
  };

  const handleFieldChange = (row: LambRow, field: keyof LambRow, value: string) => {
    onUpdateRow({ ...row, [field]: value });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden h-full flex flex-col">
       <div className="overflow-auto flex-1 custom-scrollbar">
         <table className="w-full text-sm text-left border-collapse">
           <thead className="text-[10px] text-gray-900 uppercase bg-gray-100 border-b-2 border-gray-800 sticky top-0 z-10 shadow-sm">
             <tr>
               <th className="px-4 py-3 font-black border-r-2 border-gray-800 w-24 bg-gray-200">Folio</th>
               <th className="px-4 py-3 font-bold border-r-2 border-gray-800 w-24">Asesor</th>
               <th className="px-4 py-3 font-bold border-r-2 border-gray-800 min-w-[150px]">Cliente</th>
               <th className="px-4 py-3 font-bold border-r-2 border-gray-800 w-24 text-center">Fecha Venta</th>
               <th className="px-4 py-3 font-bold border-r-2 border-gray-800 min-w-[200px] text-center">QTY</th>
               <th className="px-4 py-3 font-bold border-r-2 border-gray-800 w-20 text-center leading-tight">Specs Solicitar</th>
               <th className="px-4 py-3 font-bold border-r-2 border-gray-800 w-24 text-center leading-tight">Inst Progr</th>
               <th className="px-4 py-3 font-bold border-r-2 border-gray-800 w-20 text-center leading-tight">Specs Insta.</th>
               <th className="px-4 py-3 font-bold border-r-2 border-gray-800 w-24 text-center">Recoleccion</th>
               <th className="px-4 py-3 font-bold border-r-2 border-gray-800 w-24 text-center">Recordator</th>
               <th className="px-4 py-3 font-bold w-24 text-center">Cobranza</th>
             </tr>
           </thead>
           <tbody className="divide-y-2 divide-gray-800">
             {rows.map((row, index) => (
               <tr key={row.id} className="bg-white hover:bg-purple-50 transition-colors border-b-2 border-gray-800">
                 <td className="px-4 py-4 font-mono font-black text-[11px] text-purple-900 border-r-2 border-gray-800 bg-gray-50/50">{row.folio || '-'}</td>
                 <td className="px-4 py-4 font-black text-purple-900 border-r-2 border-gray-800 uppercase text-[10px]">{row.asesor}</td>
                 <td className="px-4 py-4 text-purple-800 border-r-2 border-gray-800 font-black uppercase text-[11px]">{row.cliente}</td>
                 <td className="px-4 py-4 border-r-2 border-gray-800 text-center">
                    <input type="date" className="text-[10px] w-full bg-transparent border-none outline-none text-purple-800 font-bold" value={row.fechaVenta || ''} onChange={(e) => handleFieldChange(row, 'fechaVenta', e.target.value)} />
                 </td>
                 <td className="px-4 py-4 text-purple-900 font-bold border-r-2 border-gray-800 text-xs">
                    <textarea className="w-full bg-transparent outline-none resize-none h-12 custom-scrollbar" value={row.qty || ''} onChange={e=>handleFieldChange(row, 'qty', e.target.value)} placeholder="Detalles de materiales..." />
                 </td>
                 <td className="px-4 py-4 text-center border-r-2 border-gray-800 cursor-pointer hover:bg-white" onClick={() => handleToggle(row, 'specsSolicitar')}>
                    <StatusIcon status={row.specsSolicitar} />
                 </td>
                 <td className="px-4 py-4 border-r-2 border-gray-800 text-center">
                    <input type="date" className="text-[10px] w-full bg-transparent border-none outline-none text-purple-800 font-bold" value={row.instProgr || ''} onChange={(e) => handleFieldChange(row, 'instProgr', e.target.value)} />
                 </td>
                 <td className="px-4 py-4 text-center border-r-2 border-gray-800 cursor-pointer hover:bg-white" onClick={() => handleToggle(row, 'specsInsta')}>
                    <StatusIcon status={row.specsInsta} />
                 </td>
                 <td className="px-4 py-4 text-center border-r-2 border-gray-800 cursor-pointer hover:bg-white" onClick={() => handleToggle(row, 'recoleccion')}>
                    <StatusIcon status={row.recoleccion} />
                 </td>
                 <td className="px-4 py-4 text-center border-r-2 border-gray-800 cursor-pointer hover:bg-white" onClick={() => handleToggle(row, 'recordator')}>
                    <StatusIcon status={row.recordator} />
                 </td>
                 <td className="px-4 py-4 text-center cursor-pointer hover:bg-white" onClick={() => handleToggle(row, 'cobranza')}>
                    <StatusIcon status={row.cobranza} />
                 </td>
               </tr>
             ))}
             {rows.length === 0 && (
               <tr><td colSpan={11} className="py-20 text-center text-gray-400 uppercase font-black text-xs tracking-widest">Sin registros</td></tr>
             )}
           </tbody>
         </table>
       </div>
    </div>
  );
};
