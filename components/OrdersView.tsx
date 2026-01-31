
import React, { useState } from 'react';
import { Order, BusinessUnit } from '../types';
import { Archive } from 'lucide-react';

interface OrdersViewProps {
  orders: Order[];
  onArchiveOrder?: (id: string) => void;
}

export const OrdersView: React.FC<OrdersViewProps> = ({ orders, onArchiveOrder }) => {
  const [activeTab, setActiveTab] = useState<BusinessUnit>('Studio Tapiz');

  const tabs: BusinessUnit[] = ['Studio Tapiz', 'Studio Blinds', 'Lambritech', 'Studio Taller Carpintería', 'Studio Taller Tapicería', 'Studio Línea diseño'];
  
  const filteredOrders = orders.filter(o => o.businessUnit === activeTab);

  const renderItems = (order: Order) => {
    return order.items.map((item: any, idx) => (
      <div key={idx} className="text-xs text-gray-600 border-b border-gray-100 last:border-0 py-1">
        <span className="font-bold text-gray-800">
           {'catalog' in item ? `[${item.catalog}] ` : ''}
           {'product' in item ? `[${item.product}] ` : ''}
           {'type' in item ? `[${item.type}] ` : ''}
           {'proyecto' in item ? `[PROYECTO: ${item.proyecto}] ` : ''}
        </span>
        {'reference' in item ? item.reference : ''}
        {'color' in item ? item.color : ''}
        {'model' in item ? `${item.provider} - ${item.model}` : ''}
        <span className="ml-2 bg-gray-100 px-1 rounded">
           Qty: {'qty' in item ? item.qty : (`${item.width}x${item.height}` || '1')}
        </span>
      </div>
    ));
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-4 border-b border-gray-200 bg-gray-50 flex gap-2 overflow-x-auto no-scrollbar">
        {tabs.map(tab => (
           <button 
             key={tab}
             onClick={() => setActiveTab(tab)}
             className={`px-3 py-1.5 text-xs font-bold uppercase rounded-md whitespace-nowrap transition-colors ${
               activeTab === tab ? 'bg-blue-600 text-white' : 'bg-white text-gray-500 border border-gray-200 hover:bg-gray-100'
             }`}
           >
             {tab}
           </button>
        ))}
      </div>

      <div className="flex-1 overflow-auto custom-scrollbar p-0">
         <table className="w-full text-sm text-left">
             <thead className="text-xs text-gray-500 uppercase bg-gray-50 border-b">
                 <tr>
                     <th className="px-6 py-3 w-32">Folio</th>
                     <th className="px-6 py-3 w-32">Fecha</th>
                     <th className="px-6 py-3">Cliente</th>
                     <th className="px-6 py-3 w-1/3">Items</th>
                     <th className="px-6 py-3 w-24 text-center">Acciones</th>
                 </tr>
             </thead>
             <tbody className="divide-y divide-gray-100">
                 {filteredOrders.length === 0 ? (
                     <tr><td colSpan={5} className="p-8 text-center text-gray-400">No hay órdenes registradas.</td></tr>
                 ) : (
                     filteredOrders.map(order => (
                         <tr key={order.id} className="hover:bg-gray-50">
                             <td className="px-6 py-4">
                                <span className="bg-gray-900 text-white px-2 py-0.5 rounded font-mono font-bold text-[10px]">{order.folio || '-'}</span>
                             </td>
                             <td className="px-6 py-4 font-mono text-gray-500 text-xs">{order.date}</td>
                             <td className="px-6 py-4 font-bold text-gray-800">{order.clientName}</td>
                             <td className="px-6 py-4 bg-gray-50/50">
                                 {renderItems(order)}
                             </td>
                             <td className="px-6 py-4 text-center">
                                <button onClick={() => onArchiveOrder && onArchiveOrder(order.id)} className="p-2 text-gray-400 hover:text-red-600 transition-colors" title="Archivar Orden">
                                  <Archive className="w-4 h-4" />
                                </button>
                             </td>
                         </tr>
                     ))
                 )}
             </tbody>
         </table>
      </div>
    </div>
  );
};
