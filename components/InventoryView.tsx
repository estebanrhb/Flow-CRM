
import React, { useState } from 'react';
import { InventoryItem } from '../types';
import { Plus, Search, AlertTriangle, TrendingUp, Calendar, Info, X, MapPin } from 'lucide-react';

interface InventoryViewProps {
  inventory: InventoryItem[];
  onUpdateInventory: (item: InventoryItem, mode: 'add' | 'subtract' | 'set') => void;
}

export const InventoryView: React.FC<InventoryViewProps> = ({ inventory, onUpdateInventory }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Modal State
  const [newSku, setNewSku] = useState('');
  const [newName, setNewName] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [newStock, setNewStock] = useState('');
  const [newStoreStock, setNewStoreStock] = useState('');
  const [newReorder, setNewReorder] = useState('');
  const [newLead, setNewLead] = useState('');
  const [newReorderQty, setNewReorderQty] = useState('');
  const [newRestockDate, setNewRestockDate] = useState('');

  const filteredInv = inventory.filter(i => 
    i.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    i.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    i.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatMoney = (amount: number) => {
    return new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(amount);
  };

  const handleAddStock = () => {
    if(!newSku || !newName) return;
    const item: InventoryItem = {
        id: newSku,
        name: newName,
        description: newDesc,
        unitPrice: Number(newPrice) || 0,
        stock: Number(newStock) || 0,
        storeStock: Number(newStoreStock) || 0,
        reorderLevel: Number(newReorder) || 0,
        // Fixed: Use backgroundTimeDays instead of leadTimeDays as per InventoryItem interface
        backgroundTimeDays: Number(newLead) || 0,
        reorderQty: Number(newReorderQty) || 0,
        restockDate: newRestockDate,
        lastUpdated: new Date().toISOString()
    };
    onUpdateInventory(item, 'set');
    setIsModalOpen(false);
    clearForm();
  };

  const clearForm = () => {
    setNewSku(''); setNewName(''); setNewDesc(''); setNewPrice(''); setNewStock('');
    setNewStoreStock(''); setNewReorder(''); setNewLead(''); setNewReorderQty(''); setNewRestockDate('');
  };

  const totalInventoryValue = inventory.reduce((sum, i) => sum + (i.stock * i.unitPrice), 0);

  return (
    <div className="flex flex-col h-full bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {/* Statistics Header */}
        <div className="p-6 border-b border-gray-200 bg-gray-50/50 grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Valor Total Almacén</p>
                <p className="text-2xl font-black text-gray-900">{formatMoney(totalInventoryValue)}</p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Items Stock Bajo</p>
                <p className="text-2xl font-black text-red-600">{inventory.filter(i => i.stock <= i.reorderLevel).length}</p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Stock en Tienda (Total)</p>
                <p className="text-2xl font-black text-emerald-600">
                  {inventory.reduce((sum, i) => sum + (i.storeStock || 0), 0)}
                </p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">SKUs Activos</p>
                <p className="text-2xl font-black text-blue-600">{inventory.length}</p>
            </div>
        </div>

        <div className="p-4 border-b border-gray-200 bg-white flex justify-between items-center sticky top-0 z-20">
            <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input 
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  placeholder="Buscar por ID o Nombre..." 
                  className="pl-10 pr-4 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-gray-900 outline-none w-80"
                />
            </div>
            <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 bg-gray-900 text-white px-5 py-2.5 rounded-lg text-xs font-black uppercase tracking-widest hover:bg-black transition-all">
                <Plus className="w-4 h-4" /> Nuevo Registro
            </button>
        </div>

        <div className="flex-1 overflow-auto custom-scrollbar">
            <table className="w-full text-left border-collapse">
                <thead className="text-[10px] text-gray-500 uppercase bg-gray-50 border-b sticky top-0 z-10 whitespace-nowrap">
                    <tr>
                        <th className="px-4 py-3 font-black border-r border-gray-200">ID Inventario</th>
                        <th className="px-4 py-3 font-black border-r border-gray-200 min-w-[200px]">Nombre</th>
                        <th className="px-4 py-3 font-black border-r border-gray-200">Descripción</th>
                        <th className="px-4 py-3 font-black border-r border-gray-200 text-center">Precio Unit.</th>
                        <th className="px-4 py-3 font-black border-r border-gray-200 text-center bg-blue-50/50">Existencias Totales</th>
                        <th className="px-4 py-3 font-black border-r border-gray-200 text-center">Valor Inventario</th>
                        <th className="px-4 py-3 font-black border-r border-gray-200 text-center">Nivel Reorden</th>
                        <th className="px-4 py-3 font-black border-r border-gray-200 text-center bg-emerald-50/50">Inventario Tienda</th>
                        <th className="px-4 py-3 font-black border-r border-gray-200 text-center">Lead Time</th>
                        <th className="px-4 py-3 font-black border-r border-gray-200 text-center">Cant. Pedido</th>
                        <th className="px-4 py-3 font-black text-center">Fecha Resurtido</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-[11px]">
                    {filteredInv.map(item => {
                        const isLowStock = item.stock <= item.reorderLevel;
                        const inventoryValue = item.stock * item.unitPrice;
                        return (
                            <tr key={item.id} className={`${isLowStock ? 'bg-red-50/30' : 'bg-white'} hover:bg-gray-50 transition-colors`}>
                                <td className="px-4 py-4 font-bold text-gray-500 border-r border-gray-100 font-mono uppercase">{item.id}</td>
                                <td className="px-4 py-4 font-black text-gray-900 border-r border-gray-100 leading-tight uppercase">{item.name}</td>
                                <td className="px-4 py-4 text-gray-500 border-r border-gray-100">{item.description}</td>
                                <td className="px-4 py-4 text-center border-r border-gray-100 font-bold">{formatMoney(item.unitPrice)}</td>
                                <td className="px-4 py-4 text-center border-r border-gray-100 bg-blue-50/20">
                                    <div className="flex items-center justify-center gap-2">
                                        <span className={`px-2.5 py-1 rounded-md font-black ${
                                            item.stock <= 0 ? 'bg-red-100 text-red-700' : isLowStock ? 'bg-yellow-100 text-yellow-700' : 'bg-blue-100 text-blue-700'
                                        }`}>
                                            {item.stock}
                                        </span>
                                        {isLowStock && <AlertTriangle className="w-3 h-3 text-red-500" />}
                                    </div>
                                </td>
                                <td className={`px-4 py-4 text-center border-r border-gray-100 font-bold ${inventoryValue < 0 ? 'text-red-600' : 'text-gray-900'}`}>
                                    {formatMoney(inventoryValue)}
                                </td>
                                <td className="px-4 py-4 text-center border-r border-gray-100 font-medium text-gray-400">{item.reorderLevel}</td>
                                <td className="px-4 py-4 text-center border-r border-gray-100 bg-emerald-50/20">
                                    <span className="font-black text-emerald-700">{item.storeStock ?? '-'}</span>
                                </td>
                                {/* Fixed: Use backgroundTimeDays instead of leadTimeDays as per InventoryItem interface */}
                                <td className="px-4 py-4 text-center border-r border-gray-100 font-medium text-gray-400">{item.backgroundTimeDays}d</td>
                                <td className="px-4 py-4 text-center border-r border-gray-100 font-black text-blue-600">
                                    {item.reorderQty > 0 ? item.reorderQty : '-'}
                                </td>
                                <td className="px-4 py-4 text-center font-bold text-gray-600 whitespace-nowrap">
                                    {item.restockDate ? (
                                        <div className="flex items-center justify-center gap-1 text-[10px]">
                                            <Calendar className="w-3 h-3" />
                                            {item.restockDate}
                                        </div>
                                    ) : '-'}
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>

        {/* Modal Alimentar Inventario */}
        {isModalOpen && (
            <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-2xl overflow-hidden">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-black text-xl text-gray-900 uppercase tracking-tight">Registro de Inventario</h3>
                        <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-gray-100 rounded-full transition-all text-gray-400"><X className="w-6 h-6"/></button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                            <div>
                                <label className="text-[10px] font-black uppercase text-gray-400 mb-1 block">ID (SKU)</label>
                                <input className="w-full border p-3 rounded-xl font-bold outline-none uppercase focus:border-gray-900" value={newSku} onChange={e=>setNewSku(e.target.value)}/>
                            </div>
                            <div>
                                <label className="text-[10px] font-black uppercase text-gray-400 mb-1 block">Nombre Producto</label>
                                <input className="w-full border p-3 rounded-xl font-bold outline-none uppercase focus:border-gray-900" value={newName} onChange={e=>setNewName(e.target.value)}/>
                            </div>
                            <div>
                                <label className="text-[10px] font-black uppercase text-gray-400 mb-1 block">Descripción / Medida</label>
                                <input className="w-full border p-3 rounded-xl font-bold outline-none" value={newDesc} onChange={e=>setNewDesc(e.target.value)}/>
                            </div>
                            <div>
                                <label className="text-[10px] font-black uppercase text-gray-400 mb-1 block">Precio Unitario ($)</label>
                                <input className="w-full border p-3 rounded-xl font-bold outline-none" type="number" value={newPrice} onChange={e=>setNewPrice(e.target.value)}/>
                            </div>
                        </div>
                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="text-[10px] font-black uppercase text-gray-400 mb-1 block">Total Existencias</label>
                                    <input className="w-full border p-3 rounded-xl font-bold outline-none" type="number" value={newStock} onChange={e=>setNewStock(e.target.value)}/>
                                </div>
                                <div>
                                    <label className="text-[10px] font-black uppercase text-gray-400 mb-1 block">Stock Tienda</label>
                                    <input className="w-full border p-3 rounded-xl font-bold outline-none" type="number" value={newStoreStock} onChange={e=>setNewStoreStock(e.target.value)}/>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="text-[10px] font-black uppercase text-gray-400 mb-1 block">Nivel Reorden</label>
                                    <input className="w-full border p-3 rounded-xl font-bold outline-none" type="number" value={newReorder} onChange={e=>setNewReorder(e.target.value)}/>
                                </div>
                                <div>
                                    <label className="text-[10px] font-black uppercase text-gray-400 mb-1 block">Lead Time (Días)</label>
                                    <input className="w-full border p-3 rounded-xl font-bold outline-none" type="number" value={newLead} onChange={e=>setNewLead(e.target.value)}/>
                                </div>
                            </div>
                            <div>
                                <label className="text-[10px] font-black uppercase text-gray-400 mb-1 block">Cant. Nuevo Pedido</label>
                                <input className="w-full border p-3 rounded-xl font-bold outline-none" type="number" value={newReorderQty} onChange={e=>setNewReorderQty(e.target.value)}/>
                            </div>
                            <div>
                                <label className="text-[10px] font-black uppercase text-gray-400 mb-1 block">Fecha de Resurtido (Texto)</label>
                                <input className="w-full border p-3 rounded-xl font-bold outline-none" placeholder="Ej. Nov 3-6" value={newRestockDate} onChange={e=>setNewRestockDate(e.target.value)}/>
                            </div>
                        </div>
                    </div>
                    <div className="flex gap-4 mt-8">
                        <button onClick={() => setIsModalOpen(false)} className="flex-1 bg-gray-100 py-4 rounded-full text-xs font-black uppercase text-gray-500 hover:bg-gray-200">Cancelar</button>
                        <button onClick={handleAddStock} className="flex-1 bg-gray-900 py-4 rounded-full text-xs font-black uppercase text-white hover:bg-black shadow-xl">Guardar Cambios</button>
                    </div>
                </div>
            </div>
        )}
    </div>
  );
};
