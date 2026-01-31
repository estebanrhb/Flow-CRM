
import React from 'react';
import { Check, X, Calendar as CalendarIcon, Archive } from 'lucide-react';
import { TapizRow, TriState } from '../types';

interface StudioTapizTableProps {
  rows: TapizRow[];
  sharedFolios?: string[];
  onUpdateRow: (row: TapizRow) => void;
  onArchiveRow: (id: string) => void;
}

export const StudioTapizTable: React.FC<StudioTapizTableProps> = ({ rows, sharedFolios = [], onUpdateRow, onArchiveRow }) => {
  const nextTriState = (current: TriState): TriState => {
    if (current === true) return 'x';
    if (current === 'x') return null;
    return true;
  };

  const StatusIcon = ({ status }: { status: TriState }) => {
    if (status === true) return <Check className="w-5 h-5 text-blue-600 mx-auto stroke-[3]" />;
    if (status === 'x') return <X className="w-5 h-5 text-red-600 mx-auto stroke-[3]" />;
    return <div className="w-5 h-5 mx-auto" />;
  };

  const handleToggle = (row: TapizRow, field: keyof TapizRow) => {
    onUpdateRow({ ...row, [field]: nextTriState(row[field] as TriState) });
  };

  const handleDateChange = (row: TapizRow, field: keyof TapizRow, value: string) => {
    onUpdateRow({ ...row, [field]: value });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden h-full flex flex-col">
       <div className="overflow-auto flex-1 custom-scrollbar">
         <table className="w-full text-sm text-left border-collapse">
           <thead className="text-[10px] text-gray-700 uppercase bg-gray-50 border-b border-gray-200 sticky top-0 z-10 shadow-sm">
             <tr>
               <th className="px-4 py-3 font-black border-r border-gray-200 w-24 bg-gray-100">Folio</th>
               <th className="px-4 py-3 font-bold border-r border-gray-200 tracking-wider w-20">Asesor</th>
               <th className="px-4 py-3 font-bold border-r border-gray-200 tracking-wider min-w-[150px]">Cliente</th>
               <th className="px-4 py-3 font-bold border-r border-gray-200 w-28 text-center tracking-wider">Fecha Venta</th>
               <th className="px-4 py-3 font-bold border-r border-gray-200 w-28 text-center tracking-wider text-blue-700">Fecha Entrega</th>
               <th className="px-4 py-3 font-bold border-r border-gray-200 w-16 text-center tracking-wider">QTY</th>
               <th className="px-4 py-3 font-bold border-r border-gray-200 w-28 text-center tracking-wider">Specs</th>
               <th className="px-4 py-3 font-bold border-r border-gray-200 w-32 text-center tracking-wider leading-tight">ETA</th>
               <th className="px-4 py-3 font-bold border-r border-gray-200 w-32 text-center tracking-wider">Inst. Prog</th>
               <th className="px-4 py-3 font-bold border-r border-gray-200 w-28 text-center tracking-wider">Mat Entregado</th>
               <th className="px-4 py-3 font-bold border-r border-gray-200 w-28 text-center tracking-wider">Rec</th>
               <th className="px-4 py-3 font-bold border-r border-gray-200 w-28 text-center tracking-wider">Cobra</th>
               <th className="px-4 py-3 font-black w-24 text-center tracking-widest bg-gray-100">Archivo</th>
             </tr>
           </thead>
           <tbody className="divide-y divide-gray-100">
             {rows.map((row, index) => {
                const isShared = sharedFolios.includes(row.folio);
                return (
                  <tr key={row.id} className={`${index % 2 === 0 ? 'bg-white' : 'bg-gray-50/30'} hover:bg-blue-50/50 transition-colors`}>
                    <td className="px-4 py-3 font-mono font-black text-[11px] text-gray-900 border-r border-gray-100 bg-gray-50/50">{row.folio || '-'}</td>
                    <td className="px-4 py-3 font-medium text-gray-900 border-r border-gray-100">{row.asesor}</td>
                    <td className="px-4 py-3 text-gray-800 border-r border-gray-100 font-medium">{row.cliente}</td>
                    <td className="px-4 py-3 text-gray-600 border-r border-gray-100 text-center font-mono text-[10px]">{row.fechaVenta}</td>
                    <td className="px-4 py-3 text-blue-600 border-r border-gray-100 text-center font-medium font-mono text-[10px]">{row.fechaEntrega || '-'}</td>
                    <td className="px-4 py-3 text-center font-mono font-bold text-gray-700 border-r border-gray-100">{row.qty}</td>
                    <td className="px-4 py-3 text-center border-r border-gray-100 cursor-pointer" onClick={() => handleToggle(row, 'solicitarSpecs')}>
                        <StatusIcon status={row.solicitarSpecs} />
                    </td>
                    <td className="px-2 py-3 text-center border-r border-gray-100">
                        <input type="date" className="text-[10px] w-full bg-transparent border-none outline-none text-gray-600" value={row.eta || ''} onChange={(e) => handleDateChange(row, 'eta', e.target.value)} />
                    </td>
                    <td className="px-2 py-3 text-center border-r border-gray-100">
                        <input type="date" className="text-[10px] w-full bg-transparent border-none outline-none text-gray-600" value={row.instProgram || ''} onChange={(e) => handleDateChange(row, 'instProgram', e.target.value)} />
                    </td>
                    <td className="px-4 py-3 text-center border-r border-gray-100 cursor-pointer" onClick={() => handleToggle(row, 'matEntregado')}>
                        <StatusIcon status={row.matEntregado} />
                    </td>
                    <td className="px-4 py-3 text-center border-r border-gray-100 cursor-pointer" onClick={() => handleToggle(row, 'recordatorio')}>
                        <StatusIcon status={row.recordatorio} />
                    </td>
                    <td className="px-4 py-3 text-center border-r border-gray-100 cursor-pointer" onClick={() => handleToggle(row, 'cobranza')}>
                        <StatusIcon status={row.cobranza} />
                    </td>
                    <td className="px-4 py-3 text-center bg-gray-50/50">
                        <button 
                          disabled={isShared}
                          onClick={() => onArchiveRow(row.id)}
                          title={isShared ? "Archivar en tablero Ejecución" : "Archivar venta individual"}
                          className={`p-2 rounded-lg transition-all ${isShared ? 'text-gray-200' : 'text-gray-400 hover:text-red-600 hover:bg-red-50'}`}
                        >
                          <Archive className="w-4 h-4" />
                        </button>
                    </td>
                  </tr>
                );
             })}
             {rows.length === 0 && (
                 <tr><td colSpan={13} className="py-20 text-center text-gray-400 uppercase font-black text-xs tracking-widest">Sin registros</td></tr>
             )}
           </tbody>
         </table>
       </div>
    </div>
  );
};
