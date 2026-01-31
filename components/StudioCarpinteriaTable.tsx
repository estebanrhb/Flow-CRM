
import React from 'react';
import { Check, X } from 'lucide-react';
import { CarpRow, TriState } from '../types';

interface StudioCarpinteriaTableProps {
  rows: CarpRow[];
  onUpdateRow: (row: CarpRow) => void;
}

export const StudioCarpinteriaTable: React.FC<StudioCarpinteriaTableProps> = ({ rows, onUpdateRow }) => {
  const nextTriState = (current: TriState): TriState => {
    if (current === true) return 'x';
    if (current === 'x') return null;
    return true;
  };

  const StatusIcon = ({ status }: { status: TriState }) => {
    if (status === true) return <Check className="w-4 h-4 text-orange-700 mx-auto stroke-[3]" />;
    if (status === 'x') return <X className="w-4 h-4 text-red-600 mx-auto stroke-[3]" />;
    return <div className="w-4 h-4 mx-auto" />;
  };

  const handleToggle = (row: CarpRow, field: keyof CarpRow) => {
    onUpdateRow({ ...row, [field]: nextTriState(row[field] as TriState) });
  };

  const handleFieldChange = (row: CarpRow, field: keyof CarpRow, value: string) => {
    onUpdateRow({ ...row, [field]: value });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden h-full flex flex-col">
       <div className="overflow-auto flex-1 custom-scrollbar">
         <table className="w-full text-xs text-left border-collapse">
           <thead className="text-[10px] text-orange-900 uppercase bg-orange-50 border-b border-orange-200 sticky top-0 z-10 shadow-sm whitespace-nowrap">
             <tr className="h-32">
               <th className="px-2 py-3 font-black border-r border-orange-200 w-24 bg-orange-100 sticky left-0 z-30">Folio</th>
               <th className="px-2 py-3 font-bold border-r border-orange-200 w-20 bg-orange-50 sticky left-24 z-20">Asesor</th>
               <th className="px-2 py-3 font-bold border-r border-orange-200 min-w-[140px] bg-orange-50 sticky left-44 z-20">Cliente</th>
               
               {[
                 { label: 'Specs/Modelo', bg: 'bg-orange-100/50', key: 'specsModelo' },
                 { label: 'BOM 1', bg: 'bg-orange-100', key: 'bom1' },
                 { label: 'Levantam', bg: 'bg-orange-50', key: 'levantam' },
                 { label: 'Inicio/Modelo', bg: 'bg-orange-100/50', key: 'inicioModelo' },
                 { label: 'Revision Karla', bg: 'bg-orange-50', key: 'revKarla1' },
                 { label: 'Revision Larry', bg: 'bg-orange-50', key: 'revLarry1' },
                 { label: 'Modelo Final', bg: 'bg-orange-200/50', key: 'modeloFinal' },
                 { label: 'Rev Compañeras', bg: 'bg-orange-50', key: 'revCompaneras' },
                 { label: 'Revision Karla', bg: 'bg-orange-50', key: 'revKarla2' },
                 { label: 'Revision Larry', bg: 'bg-orange-50', key: 'revLarry2' },
                 { label: 'BOM 2', bg: 'bg-orange-100', key: 'bom2' },
                 { label: 'Inicio/Pianos', bg: 'bg-orange-100/50', key: 'inicioPianos' },
                 { label: 'Rev K/L', bg: 'bg-orange-50', key: 'revKL1' },
                 { label: 'Pianos Fin', bg: 'bg-orange-200/50', key: 'pianosFin' },
                 { label: 'Rev K/L', bg: 'bg-orange-50', key: 'revKL2' },
                 { label: 'Anticipo', bg: 'bg-orange-200', key: 'anticipo' },
                 { label: '2 Días Specs', bg: 'bg-orange-100/50', key: 'diasSpecs' },
                 { label: '5 Días Anti', bg: 'bg-orange-100/50', key: 'diasAnti' },
                 { label: '15 Días Pianos', bg: 'bg-orange-200/50', key: 'diasPianos' },
                 { label: 'ETD', bg: 'bg-orange-100', key: 'etd' },
                 { label: 'Cloud', bg: 'bg-orange-50', key: 'cloud' },
                 { label: 'Rev K/L', bg: 'bg-orange-50', key: 'revKL3' },
                 { label: 'Enviar Pago', bg: 'bg-orange-100/50', key: 'envPago' },
                 { label: 'Pagado', bg: 'bg-orange-200', key: 'pagado' },
                 { label: 'Recepcion', bg: 'bg-orange-100', key: 'recepcion' },
                 { label: 'Confirmar', bg: 'bg-orange-100', key: 'confirmar' }
               ].map((col, i) => (
                 <th key={i} className={`px-1 py-2 border-r border-orange-200 w-8 text-center ${col.bg}`}>
                    <div className="[writing-mode:vertical-rl] rotate-180 inline-block font-bold tracking-tighter">
                      {col.label}
                    </div>
                 </th>
               ))}
               <th className="px-4 py-3 font-bold bg-orange-50">Notas</th>
             </tr>
           </thead>
           <tbody className="divide-y divide-orange-100">
             {rows.map((row, index) => (
               <tr key={row.id} className={`${index % 2 === 0 ? 'bg-white' : 'bg-orange-50/10'} hover:bg-orange-50 transition-colors`}>
                 <td className="px-2 py-2 font-mono font-black text-[11px] text-orange-900 border-r border-orange-100 sticky left-0 bg-inherit z-10 uppercase">{row.folio || '-'}</td>
                 <td className="px-2 py-2 font-bold text-orange-900 border-r border-orange-100 sticky left-24 bg-inherit z-10 uppercase">{row.asesor}</td>
                 <td className="px-2 py-2 text-orange-900 border-r border-orange-100 font-bold sticky left-44 bg-inherit z-10 leading-tight uppercase">{row.cliente}</td>
                 
                 {[
                   'specsModelo', 'bom1', 'levantam', 'inicioModelo', 'revKarla1', 'revLarry1', 
                   'modeloFinal', 'revCompaneras', 'revKarla2', 'revLarry2', 'bom2', 'inicioPianos', 
                   'revKL1', 'pianosFin', 'revKL2', 'anticipo', 'diasSpecs', 'diasAnti', 'diasPianos',
                   'etd', 'cloud', 'revKL3', 'envPago', 'pagado', 'recepcion', 'confirmar'
                 ].map((field, i) => (
                    <td key={i} className="px-1 py-2 text-center border-r border-orange-100 cursor-pointer hover:bg-white" onClick={() => handleToggle(row, field as keyof CarpRow)}>
                        <StatusIcon status={row[field as keyof CarpRow] as TriState} />
                    </td>
                 ))}
                 <td className="px-2 py-2 min-w-[150px]">
                    <input className="w-full bg-transparent outline-none italic text-orange-800 text-[10px]" value={row.notes || ''} onChange={e=>handleFieldChange(row, 'notes', e.target.value)} placeholder="..." />
                 </td>
               </tr>
             ))}
             {rows.length === 0 && (
               <tr><td colSpan={31} className="py-20 text-center text-gray-400 uppercase font-black text-xs tracking-widest">Sin registros</td></tr>
             )}
           </tbody>
         </table>
       </div>
    </div>
  );
};
