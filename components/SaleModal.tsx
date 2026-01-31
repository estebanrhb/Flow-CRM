
import React, { useState, useEffect, useMemo } from 'react';
import { 
  Task, SaleType, BusinessUnit, Order, SaleRecord, InventoryItem, 
  OrderItemTapiz, OrderItemBlinds, OrderItemLambritech, OrderItemCarpinteria, OrderItemTapiceria, OrderItemStudioLinea, Client 
} from '../types';
import { 
  X, Check, ChevronRight, Plus, Trash2, Search, AlertCircle, 
  Package, ShoppingCart, DollarSign, Hammer, Layers, Wrench, 
  Zap, Info, Sofa, Ruler, Scissors, Box, Blinds as BlindsIcon, 
  Table, PenTool, ClipboardList 
} from 'lucide-react';
import { ADVISORS } from '../constants';
import { getMexicaliDate } from '../utils/mexicaliTime';

interface SaleModalProps {
  task: Task;
  inventory: InventoryItem[];
  clients: Client[];
  onClose: () => void;
  onComplete: (sales: SaleRecord[], orders: Order[], inventoryUpdates: InventoryItem[]) => void;
}

const SALE_TYPES: SaleType[] = [
  'Venta sin seguimiento', 
  'Venta Individual', 
  'Venta Microproyecto', 
  'Venta Proyecto', 
  'Venta MacroProyecto'
];

const UNIT_GROUPS: Record<SaleType, BusinessUnit[]> = {
  'Venta sin seguimiento': ['Studio Tapiz', 'Studio Blinds', 'Studio Taller Carpintería', 'Studio Taller Tapicería', 'Lambritech', 'Studio Workplace', 'Studio Living', 'Studio Línea diseño'],
  'Venta Individual': ['Studio Tapiz', 'Studio Blinds', 'Studio Taller Carpintería', 'Studio Taller Tapicería', 'Lambritech', 'Studio Workplace', 'Studio Living', 'Studio Línea diseño'],
  'Venta Microproyecto': ['Studio Tapiz', 'Studio Blinds', 'Studio Taller Carpintería', 'Studio Taller Tapicería', 'Lambritech', 'Studio Workplace', 'Studio Living', 'Studio Línea diseño', 'Studio Línea ejecución', 'Servicios Externos'],
  'Venta Proyecto': ['Studio Tapiz', 'Studio Blinds', 'Studio Taller Carpintería', 'Studio Taller Tapicería', 'Lambritech', 'Studio Workplace', 'Studio Living', 'Studio Línea diseño', 'Studio Línea ejecución', 'Servicios Externos', 'Obra', 'Apoyo Contable'],
  'Venta MacroProyecto': ['Studio Tapiz', 'Studio Blinds', 'Studio Taller Carpintería', 'Studio Taller Tapicería', 'Lambritech', 'Studio Workplace', 'Studio Living', 'Studio Línea diseño', 'Studio Línea ejecución', 'Servicios Externos', 'Obra', 'Apoyo Contable', 'Apoyo Dirección']
};

export const SaleModal: React.FC<SaleModalProps> = ({ task, inventory, clients, onClose, onComplete }) => {
  const [step, setStep] = useState<number>(() => task.title === 'Venta sin seguimiento' ? 1 : 0);
  const [saleType, setSaleType] = useState<SaleType | null>(() => task.title === 'Venta sin seguimiento' ? 'Venta sin seguimiento' : null);
  const [selectedUnits, setSelectedUnits] = useState<BusinessUnit[]>([]);
  const [currentUnitIndex, setCurrentUnitIndex] = useState(0);

  const [salesBuffer, setSalesBuffer] = useState<SaleRecord[]>([]);
  const [ordersBuffer, setOrdersBuffer] = useState<Order[]>([]);
  const [inventoryBuffer, setInventoryBuffer] = useState<InventoryItem[]>([]);

  const [saleDate, setSaleDate] = useState(getMexicaliDate());
  const [deliveryDate, setDeliveryDate] = useState('');
  const [advisorName, setAdvisorName] = useState(task.advisor || ADVISORS[0].abbr);
  
  const [clientSearch, setClientSearch] = useState(task.company || '');
  const [showClientSuggestions, setShowClientSuggestions] = useState(false);
  const filteredClients = useMemo(() => 
    clients.filter(c => `${c.firstName} ${c.lastName}`.toLowerCase().includes(clientSearch.toLowerCase())),
    [clients, clientSearch]
  );
  const isValidClient = clients.some(c => `${c.firstName} ${c.lastName}` === clientSearch);

  const [amount1, setAmount1] = useState('');
  const [amount2, setAmount2] = useState('');
  const [advance, setAdvance] = useState('');
  const [currentOrderItems, setCurrentOrderItems] = useState<any[]>([]);

  // States de captura por unidad
  const [tapizCat, setTapizCat] = useState('');
  const [tapizRef, setTapizRef] = useState('');
  const [tapizQty, setTapizQty] = useState('');
  
  const [lineaProyecto, setLineaProyecto] = useState('');
  
  const [lambProdId, setLambProdId] = useState('');
  const [lambQ, setLambQ] = useState('');
  
  const [blType, setBlType] = useState<'Persiana' | 'Cortina'>('Persiana');
  const [blProv, setBlProv] = useState('');
  const [blMod, setBlMod] = useState('');
  const [blFab, setBlFab] = useState('');
  const [blW, setBlW] = useState('');
  const [blH, setBlH] = useState('');

  // CARPINTERIA
  const [carpTiempoEntrega, setCarpTiempoEntrega] = useState('');
  const [carpCategory, setCarpCategory] = useState<any>('');
  const [carpFurniture, setCarpFurniture] = useState<string[]>([]);
  const [carpMatFrentes, setCarpMatFrentes] = useState('');
  const [carpObs, setCarpObs] = useState('');

  // TAPICERIA
  const [tapiFurniture, setTapiFurniture] = useState<string[]>([]);
  const [tapiModel, setTapiModel] = useState('');
  const [tapiQty, setTapiQty] = useState('');
  const [tapiFabric, setTapiFabric] = useState('');
  const [tapiObs, setTapiObs] = useState('');

  const currentUnit = selectedUnits[currentUnitIndex];

  const formatCurrency = (val: string) => {
    let num = val.replace(/[^0-9.]/g, '');
    if (!num) return '';
    const parts = num.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return `$ ${parts.slice(0, 2).join('.')}`;
  };

  const parseCurrency = (val: string) => parseFloat(val.replace(/[^0-9.]/g, '')) || 0;

  const handleUnitToggle = (unit: BusinessUnit) => {
    if (!saleType) return;
    const isSelected = selectedUnits.includes(unit);
    if (isSelected) {
      setSelectedUnits(prev => prev.filter(u => u !== unit));
    } else {
      let max = 7;
      if (saleType === 'Venta sin seguimiento' || saleType === 'Venta Individual') max = 1;
      if (saleType === 'Venta Microproyecto') max = 4;
      if (selectedUnits.length < max) setSelectedUnits(prev => [...prev, unit]);
    }
  };

  const resetUnitForms = () => {
    setAmount1(''); setAmount2(''); setAdvance('');
    setCurrentOrderItems([]);
    setTapizCat(''); setTapizRef(''); setTapizQty('');
    setLambProdId(''); setLambQ(''); setBlProv(''); setBlMod(''); setBlFab(''); setBlW(''); setBlH('');
    setCarpFurniture([]); setCarpCategory(''); setTapiFurniture([]); setTapiModel('');
    setLineaProyecto(''); setDeliveryDate(''); setCarpTiempoEntrega('');
  };

  const addTapizItem = () => {
    if (!tapizCat || !tapizRef || !tapizQty) return;
    setCurrentOrderItems(prev => [...prev, { 
      id: Date.now().toString(), 
      catalog: tapizCat, 
      reference: tapizRef, 
      qty: Number(tapizQty) 
    }]);
    setTapizCat(''); setTapizRef(''); setTapizQty('');
  };

  const addBlindsItem = () => {
    if (!blMod || !blFab) return;
    setCurrentOrderItems(prev => [...prev, {
      id: Date.now().toString(),
      type: blType,
      provider: blProv,
      model: blMod,
      fabric: blFab,
      width: Number(blW),
      height: Number(blH)
    }]);
    setBlMod(''); setBlFab(''); setBlW(''); setBlH('');
  };

  const addLambItem = () => {
    const selectedProduct = inventory.find(i => i.id === lambProdId);
    if (!selectedProduct || !lambQ) return;
    const qtyNum = Number(lambQ);
    const unitP = selectedProduct.unitPrice || 0;
    const sub = qtyNum * unitP;

    setCurrentOrderItems(prev => [...prev, { 
      id: Date.now().toString(), 
      product: selectedProduct.name, 
      qty: qtyNum, 
      sku: selectedProduct.id,
      unitPrice: unitP,
      subtotal: sub
    }]);
    
    setInventoryBuffer(prev => {
        const existing = prev.find(i => i.id === selectedProduct.id);
        if (existing) {
            return prev.map(i => i.id === selectedProduct.id ? { ...i, stock: qtyNum } : i);
        }
        return [...prev, { ...selectedProduct, stock: qtyNum, lastUpdated: new Date().toISOString() }];
    });
    setLambProdId(''); setLambQ(''); 
  };

  const handleNextUnit = () => {
    if (!isValidClient) return;
    
    let finalItems = [];
    if (currentUnit === 'Studio Tapiz') finalItems = currentOrderItems;
    else if (currentUnit === 'Studio Blinds') finalItems = currentOrderItems;
    else if (currentUnit === 'Lambritech') finalItems = currentOrderItems;
    else if (currentUnit === 'Studio Línea diseño') finalItems = [{ id: Date.now().toString(), proyecto: lineaProyecto }];
    else if (currentUnit === 'Studio Taller Carpintería') finalItems = [{ 
      id: Date.now().toString(), 
      category: carpCategory, 
      furnitureType: carpFurniture, 
      materialFrentes: carpMatFrentes,
      observaciones: carpObs,
      tiempoEntregaSemanas: carpTiempoEntrega
    }];
    else if (currentUnit === 'Studio Taller Tapicería') finalItems = [{ 
      id: Date.now().toString(), 
      furnitureType: tapiFurniture, 
      model: tapiModel, 
      qty: tapiQty, 
      fabric: tapiFabric,
      observations: tapiObs
    }];

    const moneyMat = parseCurrency(amount1);
    const moneyInst = parseCurrency(amount2);
    const moneyAdv = parseCurrency(advance);
    const total = (currentUnit === 'Studio Tapiz' || currentUnit === 'Lambritech') ? moneyMat + moneyInst : moneyMat;

    const newSale: SaleRecord = {
      id: Math.random().toString(36).substr(2, 9),
      folio: '', 
      taskId: task.id,
      clientName: clientSearch,
      advisor: advisorName,
      businessUnit: currentUnit,
      saleDate,
      deliveryDate,
      totalQuoted: moneyMat,
      totalQuotedInstall: (currentUnit === 'Studio Tapiz' || currentUnit === 'Lambritech') ? moneyInst : undefined,
      totalAdvance: moneyAdv,
      totalLiquidation: total - moneyAdv,
      concept: 'Anticipo',
      saleType: saleType || 'Venta Individual'
    };

    const newOrder: Order = {
      id: Math.random().toString(36).substr(2, 9),
      folio: '', 
      taskId: task.id,
      clientName: clientSearch,
      advisor: advisorName,
      businessUnit: currentUnit,
      date: saleDate,
      deliveryDate,
      items: finalItems
    };

    const updatedSales = [...salesBuffer, newSale];
    const updatedOrders = [...ordersBuffer, newOrder];

    if (currentUnitIndex < selectedUnits.length - 1) {
      setSalesBuffer(updatedSales);
      setOrdersBuffer(updatedOrders);
      setCurrentUnitIndex(prev => prev + 1);
      resetUnitForms();
    } else {
      onComplete(updatedSales, updatedOrders, inventoryBuffer);
    }
  };

  useEffect(() => {
    if (currentUnit === 'Lambritech' && currentOrderItems.length > 0) {
      const totalMat = currentOrderItems.reduce((sum, item) => sum + (item.subtotal || 0), 0);
      setAmount1(formatCurrency(totalMat.toString()));
    }
  }, [currentOrderItems, currentUnit]);

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-[60] flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-6xl max-h-[95vh] overflow-hidden flex flex-col border border-white/20">
        <div className="px-8 py-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gray-900 rounded-xl flex items-center justify-center text-white shadow-lg">
               <ShoppingCart className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tight leading-none">
                {step === 0 ? 'Nueva Venta' : step === 1 ? 'Unidades' : `Configurar ${currentUnit}`}
              </h2>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">
                {saleType || 'Categoría pendiente'} • Paso {step + 1} de 3
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full transition-all text-gray-400 hover:text-gray-900"><X className="w-6 h-6" /></button>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar">
          {step === 0 && (
            <div className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {SALE_TYPES.filter(t => t !== 'Venta sin seguimiento').map(type => (
                <button 
                  key={type}
                  onClick={() => { setSaleType(type); setStep(1); }}
                  className="p-8 border-2 border-gray-100 rounded-2xl hover:border-blue-500 hover:bg-blue-50/50 transition-all text-left group flex flex-col justify-between h-44"
                >
                  <div className="bg-gray-100 w-10 h-10 rounded-lg flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                    <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600" />
                  </div>
                  <div>
                    <span className="block font-black text-gray-900 uppercase text-sm mb-1">{type}</span>
                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wide">Iniciar Registro</span>
                  </div>
                </button>
              ))}
            </div>
          )}

          {step === 1 && saleType && (
            <div className="p-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {UNIT_GROUPS[saleType].map(unit => {
                  const active = selectedUnits.includes(unit);
                  return (
                    <button
                      key={unit}
                      onClick={() => handleUnitToggle(unit)}
                      className={`p-5 rounded-2xl border-2 text-left transition-all relative ${
                        active ? 'border-gray-900 bg-gray-900 text-white shadow-xl' : 'border-gray-100 text-gray-400 hover:border-gray-300'
                      }`}
                    >
                      <span className="text-[11px] font-black uppercase leading-tight block">{unit}</span>
                      {active && <Check className="w-4 h-4 absolute top-2 right-2 opacity-50" />}
                    </button>
                  );
                })}
              </div>
              <div className="mt-12 flex justify-between items-center">
                <button onClick={() => task.title === 'Venta sin seguimiento' ? onClose() : setStep(0)} className="text-xs font-black uppercase text-gray-300 hover:text-gray-900 transition-colors">Atrás</button>
                <button disabled={selectedUnits.length === 0} onClick={() => { setStep(2); resetUnitForms(); }} className="bg-gray-900 text-white px-10 py-4 rounded-full font-black text-xs uppercase shadow-2xl transition-all disabled:opacity-20">Configurar Unidades ({selectedUnits.length})</button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="p-10 space-y-10">
              {/* Bloque de Información del Cliente y Advisor */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="relative">
                  <label className="text-[10px] font-black uppercase text-gray-400 mb-2 block">Cliente Registrado</label>
                  <div className="relative">
                    <input value={clientSearch} onChange={e => { setClientSearch(e.target.value); setShowClientSuggestions(true); }} onFocus={() => setShowClientSuggestions(true)} className={`w-full border-b-2 py-3 font-black text-gray-900 outline-none transition-all ${!isValidClient && clientSearch ? 'border-red-300 text-red-500' : 'border-gray-200 focus:border-gray-900'}`} />
                    {showClientSuggestions && clientSearch && (
                      <div className="absolute top-full left-0 w-full bg-white border shadow-2xl rounded-xl mt-2 z-50 max-h-48 overflow-y-auto">
                        {filteredClients.map(c => (
                          <div key={c.id} onClick={() => { setClientSearch(`${c.firstName} ${c.lastName}`); setShowClientSuggestions(false); }} className="p-3 hover:bg-gray-50 cursor-pointer border-b last:border-0"><span className="text-xs font-black text-gray-900 uppercase">{c.firstName} {c.lastName}</span></div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase text-gray-400 mb-2 block">Vendedora</label>
                  <select value={advisorName} onChange={e => setAdvisorName(e.target.value)} className="w-full border-b-2 border-gray-200 py-3 font-black text-gray-900 bg-transparent outline-none focus:border-gray-900">{ADVISORS.map(a => <option key={a.abbr} value={a.abbr}>{a.name}</option>)}</select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div><label className="text-[10px] font-black uppercase text-gray-400 mb-2 block">Fecha Venta</label><input type="date" value={saleDate} onChange={e=>setSaleDate(e.target.value)} className="w-full border-b-2 border-gray-200 py-3 font-bold text-gray-700 outline-none" /></div>
                    <div><label className="text-[10px] font-black uppercase text-gray-400 mb-2 block">Entrega (Sem)</label><input value={carpTiempoEntrega} onChange={e=>setCarpTiempoEntrega(e.target.value)} placeholder="Ej: 8" className="w-full border-b-2 border-gray-200 py-3 font-bold text-gray-700 outline-none" /></div>
                </div>
                <div><label className="text-[10px] font-black uppercase text-gray-400 mb-2 block">Fecha Programada Entrega</label><input type="date" value={deliveryDate} onChange={e=>setDeliveryDate(e.target.value)} className="w-full border-b-2 border-gray-200 py-3 font-bold text-gray-700 outline-none" /></div>
              </div>

              {/* Bloque de Captura Técnica por Unidad */}
              <div className="mt-8">
                {currentUnit === 'Studio Tapiz' && (
                  <div className="bg-yellow-50/30 rounded-3xl p-8 border border-yellow-100 space-y-6">
                    <div className="flex items-center gap-2 mb-4"><Table className="w-5 h-5 text-yellow-600" /><h3 className="font-black text-gray-900 uppercase text-xs tracking-widest">CAPTURA STUDIO TAPIZ</h3></div>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
                      <div><label className="text-[9px] font-black text-gray-400 mb-1 block uppercase">Catálogo:</label><input className="w-full border-b py-2 font-bold outline-none" value={tapizCat} onChange={e=>setTapizCat(e.target.value)}/></div>
                      <div><label className="text-[9px] font-black text-gray-400 mb-1 block uppercase">Referencia:</label><input className="w-full border-b py-2 font-bold outline-none" value={tapizRef} onChange={e=>setTapizRef(e.target.value)}/></div>
                      <div><label className="text-[9px] font-black text-gray-400 mb-1 block uppercase">Cantidad (Rollos):</label><input type="number" className="w-full border-b py-2 font-bold outline-none" value={tapizQty} onChange={e=>setTapizQty(e.target.value)}/></div>
                      <button onClick={addTapizItem} className="bg-yellow-600 text-white py-2 rounded-xl text-[9px] font-black uppercase">Agregar Línea</button>
                    </div>
                  </div>
                )}

                {currentUnit === 'Studio Blinds' && (
                  <div className="bg-slate-50/50 rounded-3xl p-8 border border-slate-200 space-y-6">
                    <div className="flex items-center gap-2 mb-4"><BlindsIcon className="w-5 h-5 text-slate-800" /><h3 className="font-black text-gray-900 uppercase text-xs tracking-widest">CAPTURA STUDIO BLINDS</h3></div>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
                      <div><label className="text-[9px] font-black text-gray-400 mb-1 block uppercase">Tipo:</label><select className="w-full border-b py-2 font-bold outline-none" value={blType} onChange={e=>setBlType(e.target.value as any)}><option value="Persiana">Persiana</option><option value="Cortina">Cortina</option></select></div>
                      <div><label className="text-[9px] font-black text-gray-400 mb-1 block uppercase">Modelo/Tela:</label><input className="w-full border-b py-2 font-bold outline-none" value={blMod} onChange={e=>setBlMod(e.target.value)}/></div>
                      <div className="grid grid-cols-2 gap-2">
                        <div><label className="text-[9px] font-black text-gray-400 mb-1 block uppercase">Ancho:</label><input type="number" className="w-full border-b py-2 outline-none font-bold" value={blW} onChange={e=>setBlW(e.target.value)}/></div>
                        <div><label className="text-[9px] font-black text-gray-400 mb-1 block uppercase">Alto:</label><input type="number" className="w-full border-b py-2 outline-none font-bold" value={blH} onChange={e=>setBlH(e.target.value)}/></div>
                      </div>
                      <button onClick={addBlindsItem} className="bg-slate-800 text-white py-2 rounded-xl text-[9px] font-black uppercase">Agregar Medida</button>
                    </div>
                  </div>
                )}

                {currentUnit === 'Lambritech' && (
                  <div className="bg-emerald-50/30 rounded-3xl p-8 border border-emerald-100 space-y-6">
                    <div className="flex items-center gap-2 mb-4"><Box className="w-5 h-5 text-emerald-600" /><h3 className="font-black text-gray-900 uppercase text-xs tracking-widest">CAPTURA LAMBRITECH</h3></div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
                      <div className="col-span-2">
                        <label className="text-[9px] font-black text-gray-400 mb-1 block uppercase">Producto Almacén:</label>
                        <select className="w-full border-b py-2 font-bold outline-none" value={lambProdId} onChange={e=>setLambProdId(e.target.value)}>
                            <option value="">Seleccionar del Catálogo Completo...</option>
                            {inventory.map(i => (
                                <option key={i.id} value={i.id}>
                                    {i.id} - {i.name} (${i.unitPrice} MXN - Stock: {i.stock})
                                </option>
                            ))}
                        </select>
                      </div>
                      <div>
                        <label className="text-[9px] font-black text-gray-400 mb-1 block uppercase">Cantidad:</label>
                        <input type="number" className="w-full border-b py-2 outline-none font-bold" value={lambQ} onChange={e=>setLambQ(e.target.value)} />
                      </div>
                    </div>
                    <button onClick={addLambItem} className="w-full bg-emerald-600 text-white py-3 rounded-xl text-[9px] font-black uppercase">Vincular Material al Pedido</button>
                  </div>
                )}

                {currentUnit === 'Studio Línea diseño' && (
                  <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100 space-y-6">
                    <div className="flex items-center gap-2 mb-4"><PenTool className="w-5 h-5 text-gray-900" /><h3 className="font-black text-gray-900 uppercase text-xs tracking-widest">CAPTURA DISEÑO</h3></div>
                    <div><label className="text-[9px] font-black text-gray-400 mb-1 block uppercase">Nombre del Proyecto:</label><input className="w-full border-b py-2 font-bold outline-none" value={lineaProyecto} onChange={e=>setLineaProyecto(e.target.value)} placeholder="Ej. Remodelación Cocina Integral"/></div>
                  </div>
                )}

                {currentUnit === 'Studio Taller Carpintería' && (
                  <div className="bg-orange-50/30 rounded-3xl p-8 border border-orange-100 space-y-6">
                    <div className="flex items-center gap-2 mb-4"><Hammer className="w-5 h-5 text-orange-900" /><h3 className="font-black text-gray-900 uppercase text-xs tracking-widest">CAPTURA CARPINTERÍA</h3></div>
                    <div className="grid grid-cols-2 gap-6">
                      <div><label className="text-[9px] font-black text-gray-400 mb-1 block uppercase">Categoría:</label><select className="w-full border-b py-2 font-bold outline-none" value={carpCategory} onChange={e=>setCarpCategory(e.target.value)}><option value="">Seleccionar...</option><option value="Melamina">Melamina</option><option value="Fina">Fina</option><option value="Formica">Formica</option></select></div>
                      <div><label className="text-[9px] font-black text-gray-400 mb-1 block uppercase">Frentes/Material:</label><input className="w-full border-b py-2 font-bold outline-none" value={carpMatFrentes} onChange={e=>setCarpMatFrentes(e.target.value)}/></div>
                    </div>
                    <div><label className="text-[9px] font-black text-gray-400 mb-1 block uppercase">Observaciones técnicas:</label><textarea className="w-full border-b py-2 outline-none h-16 resize-none" value={carpObs} onChange={e=>setCarpObs(e.target.value)} /></div>
                  </div>
                )}

                {currentUnit === 'Studio Taller Tapicería' && (
                  <div className="bg-orange-50/30 rounded-3xl p-8 border border-orange-100 space-y-6">
                    <div className="flex items-center gap-2 mb-4"><Sofa className="w-5 h-5 text-orange-900" /><h3 className="font-black text-gray-900 uppercase text-xs tracking-widest">CAPTURA TAPICERÍA</h3></div>
                    <div className="grid grid-cols-3 gap-6">
                      <div><label className="text-[9px] font-black text-gray-400 mb-1 block uppercase">Modelo:</label><input className="w-full border-b py-2 font-bold outline-none" value={tapiModel} onChange={e=>setTapiModel(e.target.value)}/></div>
                      <div><label className="text-[9px] font-black text-gray-400 mb-1 block uppercase">Tela:</label><input className="w-full border-b py-2 font-bold outline-none" value={tapiFabric} onChange={e=>setTapiFabric(e.target.value)}/></div>
                      <div><label className="text-[9px] font-black text-gray-400 mb-1 block uppercase">Cantidad:</label><input type="number" className="w-full border-b py-2 font-bold outline-none" value={tapiQty} onChange={e=>setTapiQty(e.target.value)}/></div>
                    </div>
                  </div>
                )}

                {/* Lista de ítems capturados para unidades con múltiples líneas */}
                {currentOrderItems.length > 0 && (
                  <div className="mt-6 bg-gray-50/50 p-6 rounded-3xl border border-dashed border-gray-200">
                    <div className="flex items-center gap-2 mb-4 text-gray-400"><ClipboardList className="w-4 h-4" /><span className="text-[9px] font-black uppercase">Resumen de captura técnica:</span></div>
                    <div className="space-y-2">
                      {currentOrderItems.map((item, idx) => (
                        <div key={idx} className="flex justify-between items-center bg-white p-3 rounded-xl border border-gray-100 shadow-sm">
                           <div className="text-[10px] font-black text-gray-700 uppercase">
                              {item.catalog ? `ROLLO: ${item.catalog} - ${item.reference}` : (item.product || item.model || 'Item')} 
                              <span className="ml-2 text-blue-600">x{item.qty || (item.width ? `${item.width}x${item.height}` : '1')}</span>
                           </div>
                           <button onClick={() => setCurrentOrderItems(prev => prev.filter((_, i) => i !== idx))}><Trash2 className="w-4 h-4 text-red-300 hover:text-red-500"/></button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Bloque Financiero */}
              <div className="bg-gray-900 rounded-3xl p-10 flex flex-wrap gap-10 items-center justify-between text-white shadow-2xl mt-12">
                  <div className="flex-1 min-w-[200px]"><label className="text-[10px] font-black uppercase text-gray-400 mb-2 block tracking-widest">{currentUnit === 'Lambritech' ? 'Total Materiales:' : `Presupuesto ${currentUnit}:`}</label><input value={amount1} onChange={e => setAmount1(formatCurrency(e.target.value))} className="w-full text-4xl font-black bg-transparent border-b-2 border-gray-700 py-2 outline-none focus:border-orange-500" placeholder="$ 0.00" /></div>
                  {(currentUnit === 'Studio Tapiz' || currentUnit === 'Lambritech') && (
                    <div className="flex-1 min-w-[200px]"><label className="text-[10px] font-black uppercase text-gray-400 mb-2 block tracking-widest">Instalación:</label><input value={amount2} onChange={e => setAmount2(formatCurrency(e.target.value))} className="w-full text-4xl font-black bg-transparent border-b-2 border-gray-700 py-2 outline-none focus:border-blue-500" placeholder="$ 0.00" /></div>
                  )}
                  <div className="flex-1 min-w-[200px]"><label className="text-[10px] font-black uppercase text-green-400 mb-2 block tracking-widest">Anticipo Recibido:</label><input value={advance} onChange={e => setAdvance(formatCurrency(e.target.value))} className="w-full text-4xl font-black bg-transparent border-b-2 border-gray-700 py-2 outline-none focus:border-green-500 text-green-400" placeholder="$ 0.00" /></div>
                  <div className="text-right"><p className="text-[10px] font-black uppercase text-gray-500 mb-1 tracking-widest">Saldo Pendiente</p><p className="text-5xl font-black text-red-500 leading-none">{(() => { const m1 = parseCurrency(amount1); const m2 = parseCurrency(amount2); const adv = parseCurrency(advance); const total = (currentUnit === 'Studio Tapiz' || currentUnit === 'Lambritech') ? m1 + m2 : m1; return formatCurrency((total - adv).toString()); })()}</p></div>
              </div>

              <div className="flex justify-between items-center pt-8 border-t">
                <button onClick={() => currentUnitIndex > 0 ? setCurrentUnitIndex(prev => prev - 1) : (task.title === 'Venta sin seguimiento' ? onClose() : setStep(1))} className="text-xs font-black uppercase text-gray-300 hover:text-gray-900 transition-colors">Atrás</button>
                <button disabled={!isValidClient || !deliveryDate} onClick={handleNextUnit} className="bg-gray-900 text-white px-12 py-5 rounded-full font-black text-xs uppercase shadow-2xl disabled:opacity-20 flex items-center gap-3">{currentUnitIndex < selectedUnits.length - 1 ? 'Siguiente Unidad' : 'Finalizar Venta'}<ChevronRight className="w-4 h-4" /></button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
