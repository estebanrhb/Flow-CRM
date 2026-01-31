
import React from 'react';
import { Task, Order, SaleRecord } from '../types';
import { X, Receipt, Package, DollarSign, Hammer, Sofa, Blinds, Table, PanelLeft, Info, PenTool } from 'lucide-react';

interface SaleSummaryModalProps {
  task: Task;
  orders: Order[];
  sales: SaleRecord[];
  onClose: () => void;
}

const UNIT_ICONS: Record<string, any> = {
  'Studio Tapiz': Table,
  'Studio Blinds': Blinds,
  'Studio Taller Carpintería': Hammer,
  'Studio Taller Tapicería': Sofa,
  'Lambritech': PanelLeft,
  'Studio Línea diseño': PenTool
};

export const SaleSummaryModal: React.FC<SaleSummaryModalProps> = ({ task, orders = [], sales = [], onClose }) => {
  // Safe filtering to prevent crashes if props are missing
  const taskOrders = (orders || []).filter(o => o.taskId === task.id);
  const taskSales = (sales || []).filter(s => s.taskId === task.id);

  const formatMoney = (amount: number) => {
    return new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(amount);
  };

  const totalAdvance = taskSales.reduce((sum, s) => sum + (s.totalAdvance || 0), 0);
  const totalBalance = taskSales.reduce((sum, s) => sum + (s.totalLiquidation || 0), 0);

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-[70] flex items-center justify-center p-4">
      <div className="bg-[#f8f9fa] rounded-3xl shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-hidden flex flex-col border border-white/20">
        
        {/* Header */}
        <div className="px-8 py-6 border-b border-gray-200 flex justify-between items-center bg-white">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gray-900 rounded-xl flex items-center justify-center text-white">
               <Receipt className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-gray-900 uppercase tracking-tight leading-none">Resumen de Venta</h2>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">
                {task.company} • {task.stage}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full text-gray-400 transition-all"><X className="w-6 h-6" /></button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar space-y-8">
          
          {/* Financial Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
             <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <p className="text-[9px] font-black text-gray-400 uppercase mb-1">Total Proyecto</p>
                <p className="text-2xl font-black text-gray-900">{formatMoney(totalAdvance + totalBalance)}</p>
             </div>
             <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm border-l-4 border-l-green-500">
                <p className="text-[9px] font-black text-green-600 uppercase mb-1">Anticipo Pagado</p>
                <p className="text-2xl font-black text-green-700">{formatMoney(totalAdvance)}</p>
             </div>
             <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm border-l-4 border-l-red-500">
                <p className="text-[9px] font-black text-red-600 uppercase mb-1">Saldo Pendiente</p>
                <p className="text-2xl font-black text-red-700">{formatMoney(totalBalance)}</p>
             </div>
          </div>

          {/* Unit Details */}
          <div className="space-y-6">
             <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                <Package className="w-4 h-4" /> Especificaciones por Unidad
             </h3>

             {taskOrders.length === 0 ? (
               <div className="bg-white p-12 text-center rounded-3xl border border-dashed border-gray-200">
                  <p className="text-gray-400 font-bold uppercase text-xs italic">No hay detalles técnicos registrados para esta venta.</p>
               </div>
             ) : (
               <div className="grid grid-cols-1 gap-6">
                 {taskOrders.map((order, idx) => {
                   const Icon = UNIT_ICONS[order.businessUnit] || Package;
                   return (
                     <div key={idx} className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                        <div className="px-6 py-4 bg-gray-50 border-b border-gray-100 flex justify-between items-center">
                           <div className="flex items-center gap-3">
                              <Icon className="w-4 h-4 text-gray-600" />
                              <span className="font-black text-gray-900 uppercase text-xs tracking-tight">{order.businessUnit}</span>
                           </div>
                           <span className="text-[9px] font-black text-gray-400 uppercase">Entrega: {order.deliveryDate}</span>
                        </div>
                        <div className="p-6">
                           <div className="space-y-4">
                             {order.items.map((item: any, i) => (
                               <div key={i} className="bg-gray-50/50 rounded-2xl p-4 border border-gray-100 text-xs">
                                  {order.businessUnit === 'Studio Línea diseño' && (
                                    <div className="grid grid-cols-1">
                                      <div><p className="text-[8px] font-black text-gray-400 uppercase">Proyecto de diseño</p><p className="font-bold text-gray-900 uppercase">{item.proyecto}</p></div>
                                    </div>
                                  )}
                                  {order.businessUnit === 'Studio Tapiz' && (
                                    <div className="grid grid-cols-3 gap-4">
                                      <div><p className="text-[8px] font-black text-gray-400 uppercase">Catálogo</p><p className="font-bold">{item.catalog}</p></div>
                                      <div><p className="text-[8px] font-black text-gray-400 uppercase">Referencia</p><p className="font-bold">{item.reference}</p></div>
                                      <div><p className="text-[8px] font-black text-gray-400 uppercase">QTY</p><p className="font-bold">{item.qty}</p></div>
                                    </div>
                                  )}
                                  {order.businessUnit === 'Studio Blinds' && (
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                      <div><p className="text-[8px] font-black text-gray-400 uppercase">Tipo</p><p className="font-bold">{item.type}</p></div>
                                      <div><p className="text-[8px] font-black text-gray-400 uppercase">Modelo</p><p className="font-bold">{item.model}</p></div>
                                      <div><p className="text-[8px] font-black text-gray-400 uppercase">Tela</p><p className="font-bold">{item.fabric}</p></div>
                                      <div><p className="text-[8px] font-black text-gray-400 uppercase">Medidas</p><p className="font-bold">{item.width} x {item.height}</p></div>
                                    </div>
                                  )}
                                  {order.businessUnit === 'Studio Taller Carpintería' && (
                                    <div className="space-y-4">
                                       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                          <div><p className="text-[8px] font-black text-gray-400 uppercase">Categoría</p><p className="font-bold">{item.category}</p></div>
                                          <div className="col-span-2"><p className="text-[8px] font-black text-gray-400 uppercase">Mobiliario</p><p className="font-bold">{item.furnitureType?.join(', ')}</p></div>
                                          <div><p className="text-[8px] font-black text-gray-400 uppercase">Material Frente</p><p className="font-bold">{item.materialFrentes}</p></div>
                                       </div>
                                       <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2 border-t border-gray-100">
                                          <div><p className="text-[8px] font-black text-gray-400 uppercase">Bisagras</p><p className="font-bold">{item.herrajeBisagraTipo} ({item.herrajeBisagraCat})</p></div>
                                          <div><p className="text-[8px] font-black text-gray-400 uppercase">Rieles</p><p className="font-bold">{item.herrajeRielTipo} ({item.herrajeRielCat})</p></div>
                                          <div><p className="text-[8px] font-black text-gray-400 uppercase">Cubierta</p><p className="font-bold">{item.cubiertaTipo}: {item.cubiertaNombre}</p></div>
                                          <div><p className="text-[8px] font-black text-gray-400 uppercase">Gola</p><p className="font-bold">{item.gola ? `Sí (${item.golaTipo})` : 'No'}</p></div>
                                       </div>
                                    </div>
                                  )}
                                  {order.businessUnit === 'Studio Taller Tapicería' && (
                                    <div className="space-y-4">
                                       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                          <div className="col-span-2"><p className="text-[8px] font-black text-gray-400 uppercase">Mobiliario</p><p className="font-bold">{item.furnitureType?.join(', ')}</p></div>
                                          <div><p className="text-[8px] font-black text-gray-400 uppercase">Modelo</p><p className="font-bold">{item.model}</p></div>
                                          <div><p className="text-[8px] font-black text-gray-400 uppercase">Tela</p><p className="font-bold">{item.fabric}</p></div>
                                       </div>
                                       <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2 border-t border-gray-100">
                                          <div><p className="text-[8px] font-black text-gray-400 uppercase">Espuma</p><p className="font-bold">{item.foamType}</p></div>
                                          <div><p className="text-[8px] font-black text-gray-400 uppercase">Asientos</p><p className="font-bold">{item.seatsType}</p></div>
                                          <div><p className="text-[8px] font-black text-gray-400 uppercase">Base</p><p className="font-bold">{item.baseType}</p></div>
                                          <div><p className="text-[8px] font-black text-gray-400 uppercase">Costura</p><p className="font-bold">{item.stitchingType}</p></div>
                                       </div>
                                    </div>
                                  )}
                                  {order.businessUnit === 'Lambritech' && (
                                    <div className="grid grid-cols-2 gap-4">
                                      <div><p className="text-[8px] font-black text-gray-400 uppercase">Producto</p><p className="font-bold">{item.product}</p></div>
                                      <div><p className="text-[8px] font-black text-gray-400 uppercase">Cantidad</p><p className="font-bold">{item.qty}</p></div>
                                    </div>
                                  )}
                               </div>
                             ))}
                           </div>
                        </div>
                     </div>
                   );
                 })}
               </div>
             )}
          </div>

          {/* Additional Notes Summary */}
          <div className="bg-indigo-50/30 rounded-3xl p-8 border border-indigo-100 flex gap-6 items-start">
             <div className="bg-white p-3 rounded-2xl shadow-sm text-indigo-600 border border-indigo-50">
                <Info className="w-5 h-5" />
             </div>
             <div>
                <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1">Notas de la Venta</p>
                <p className="text-sm text-indigo-900 font-medium leading-relaxed italic">
                  {task.description || "Sin observaciones adicionales capturadas."}
                </p>
             </div>
          </div>
        </div>

        <div className="px-8 py-6 border-t border-gray-200 bg-white flex justify-between items-center">
            <button onClick={onClose} className="px-6 py-3 bg-gray-100 hover:bg-gray-200 rounded-full text-[10px] font-black uppercase tracking-widest text-gray-500 transition-all">
               Cerrar Resumen
            </button>
            <div className="flex gap-2">
               <p className="text-[10px] font-bold text-gray-400 uppercase text-right leading-tight italic">
                 Para editar los datos técnicos<br/>ve al tablero de operaciones.
               </p>
            </div>
        </div>
      </div>
    </div>
  );
};
