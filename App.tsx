
import React, { useState, useEffect, useMemo } from 'react';
import { Board } from './components/Board';
import { Header } from './components/Header';
import { StudioTapizTable } from './components/StudioTapizTable';
import { StudioBlindsTable } from './components/StudioBlindsTable';
import { StudioTapiceriaTable } from './components/StudioTapiceriaTable';
import { StudioCarpinteriaTable } from './components/StudioCarpinteriaTable';
import { StudioLineaTable } from './components/StudioLineaTable';
import { StudioEjecucionTable } from './components/StudioEjecucionTable';
import { LambritechTable } from './components/LambritechTable';
import { ClientsTable } from './components/ClientsTable';
import { OrdersView } from './components/OrdersView';
import { SalesView } from './components/SalesView';
import { InventoryView } from './components/InventoryView';
import { CalendarView } from './components/CalendarView';
import { TodayView } from './components/TodayView';
import { ArchiveView } from './components/ArchiveView';
import { SaleModal } from './components/SaleModal';

import { Task, Stage, Client, Order, SaleRecord, InventoryItem, TapizRow, BlindsRow, TapiceriaRow, CarpRow, LambRow, StudioLineaRow, StudioEjecucionRow, Priority } from './types';
import { 
  INITIAL_TASKS, INITIAL_CLIENTS, INITIAL_INVENTORY,
  INITIAL_TAPIZ_DATA, INITIAL_BLINDS_DATA, INITIAL_CARP_DATA, 
  INITIAL_TAPICERIA_DATA, INITIAL_LAMBRITECH_DATA, INITIAL_LINEA_DATA 
} from './constants';
import { AIServiceContext } from './services/geminiService';
import { GoogleGenAI } from "@google/genai";
import { 
  LayoutDashboard, Table, Blinds, Hammer, Sofa, 
  PanelLeft, Users, Briefcase, ShoppingCart, 
  TrendingUp, Package, Calendar, CalendarClock, PenTool, Rocket, Archive
} from 'lucide-react';
import { getMexicaliISO } from './utils/mexicaliTime';

const ai = process.env.API_KEY ? new GoogleGenAI({ apiKey: process.env.API_KEY }) : null;

type MainView = 'today' | 'crm' | 'operations' | 'clients' | 'orders' | 'sales' | 'inventory' | 'calendar' | 'archive';
type SubTab = 'studio' | 'blinds' | 'tapiceria' | 'carpinteria' | 'lambritech' | 'linea' | 'ejecucion';

const BRAND_THEMES: Record<SubTab | 'general', { color: string, accent: string, name: string, icon: any }> = {
  'general': { color: 'text-gray-900', accent: 'bg-gray-900', name: 'LINEA', icon: Briefcase },
  'studio': { color: 'text-yellow-600', accent: 'bg-yellow-600', name: 'TAPIZ', icon: Table },
  'blinds': { color: 'text-slate-800', accent: 'bg-slate-800', name: 'BLINDS', icon: Blinds },
  'lambritech': { color: 'text-emerald-800', accent: 'bg-emerald-800', name: 'LAMBRITECH', icon: PanelLeft },
  'tapiceria': { color: 'text-orange-900', accent: 'bg-orange-900', name: 'TALLER TAPICERÍA', icon: Sofa },
  'carpinteria': { color: 'text-orange-900', accent: 'bg-orange-900', name: 'TALLER CARPINTERÍA', icon: Hammer },
  'linea': { color: 'text-gray-900', accent: 'bg-gray-900', name: 'LÍNEA DISEÑO', icon: PenTool },
  'ejecucion': { color: 'text-indigo-900', accent: 'bg-indigo-900', name: 'EJECUCIÓN', icon: Rocket }
};

export default function App() {
  const [mainView, setMainView] = useState<MainView>('today');
  const [activeSubTab, setActiveSubTab] = useState<SubTab>('studio');
  const [isDirectSaleModalOpen, setIsDirectSaleModalOpen] = useState(false);

  const [folioCounter, setFolioCounter] = useState<number>(() => {
    const saved = localStorage.getItem('flowcrm-folio-counter');
    return saved ? parseInt(saved) : 2000;
  });
  
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('flowcrm-tasks');
    return saved ? JSON.parse(saved) : INITIAL_TASKS;
  });

  const [clients, setClients] = useState<Client[]>(() => {
    const saved = localStorage.getItem('flowcrm-clients');
    return saved ? JSON.parse(saved) : INITIAL_CLIENTS;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('flowcrm-orders');
    return saved ? JSON.parse(saved) : [];
  });

  const [sales, setSales] = useState<SaleRecord[]>(() => {
    const saved = localStorage.getItem('flowcrm-sales');
    return saved ? JSON.parse(saved) : [];
  });

  const [inventory, setInventory] = useState<InventoryItem[]>(() => {
    const saved = localStorage.getItem('flowcrm-inventory');
    return saved ? JSON.parse(saved) : INITIAL_INVENTORY;
  });

  const [tapizRows, setTapizRows] = useState<TapizRow[]>(() => {
    const saved = localStorage.getItem('flowcrm-tapiz-rows');
    return saved ? JSON.parse(saved) : INITIAL_TAPIZ_DATA;
  });

  const [blindsRows, setBlindsRows] = useState<BlindsRow[]>(() => {
    const saved = localStorage.getItem('flowcrm-blinds-rows');
    return saved ? JSON.parse(saved) : INITIAL_BLINDS_DATA;
  });

  const [lineaRows, setLineaRows] = useState<StudioLineaRow[]>(() => {
    const saved = localStorage.getItem('flowcrm-linea-rows');
    return saved ? JSON.parse(saved) : INITIAL_LINEA_DATA;
  });

  const [ejecucionRows, setEjecucionRows] = useState<StudioEjecucionRow[]>(() => {
    const saved = localStorage.getItem('flowcrm-ejecucion-rows');
    return saved ? JSON.parse(saved) : [];
  });

  const [carpRows, setCarpRows] = useState<CarpRow[]>(() => {
    const saved = localStorage.getItem('flowcrm-carp-rows');
    return saved ? JSON.parse(saved) : INITIAL_CARP_DATA;
  });

  const [tapiceriaRows, setTapiceriaRows] = useState<TapiceriaRow[]>(() => {
    const saved = localStorage.getItem('flowcrm-tapiceria-rows');
    return saved ? JSON.parse(saved) : INITIAL_TAPICERIA_DATA;
  });

  const [lambRows, setLambRows] = useState<LambRow[]>(() => {
    const saved = localStorage.getItem('flowcrm-lamb-rows');
    return saved ? JSON.parse(saved) : INITIAL_LAMBRITECH_DATA;
  });

  useEffect(() => { localStorage.setItem('flowcrm-folio-counter', folioCounter.toString()); }, [folioCounter]);
  useEffect(() => { localStorage.setItem('flowcrm-tasks', JSON.stringify(tasks)); }, [tasks]);
  useEffect(() => { localStorage.setItem('flowcrm-clients', JSON.stringify(clients)); }, [clients]);
  useEffect(() => { localStorage.setItem('flowcrm-orders', JSON.stringify(orders)); }, [orders]);
  useEffect(() => { localStorage.setItem('flowcrm-sales', JSON.stringify(sales)); }, [sales]);
  useEffect(() => { localStorage.setItem('flowcrm-inventory', JSON.stringify(inventory)); }, [inventory]);
  useEffect(() => { localStorage.setItem('flowcrm-tapiz-rows', JSON.stringify(tapizRows)); }, [tapizRows]);
  useEffect(() => { localStorage.setItem('flowcrm-blinds-rows', JSON.stringify(blindsRows)); }, [blindsRows]);
  useEffect(() => { localStorage.setItem('flowcrm-linea-rows', JSON.stringify(lineaRows)); }, [lineaRows]);
  useEffect(() => { localStorage.setItem('flowcrm-ejecucion-rows', JSON.stringify(ejecucionRows)); }, [ejecucionRows]);
  useEffect(() => { localStorage.setItem('flowcrm-carp-rows', JSON.stringify(carpRows)); }, [carpRows]);
  useEffect(() => { localStorage.setItem('flowcrm-tapiceria-rows', JSON.stringify(tapiceriaRows)); }, [tapiceriaRows]);
  useEffect(() => { localStorage.setItem('flowcrm-lamb-rows', JSON.stringify(lambRows)); }, [lambRows]);

  const updateTaskStatus = (taskId: string, newStage: Stage) => {
    setTasks(prev => prev.map(t => 
      t.id === taskId ? { ...t, stage: newStage, updatedAt: getMexicaliISO() } : t
    ));
  };

  const addTask = (task: Task) => setTasks(prev => [...prev, { ...task, createdAt: getMexicaliISO(), updatedAt: getMexicaliISO() }]);
  const updateTask = (updatedTask: Task) => setTasks(prev => prev.map(t => t.id === updatedTask.id ? { ...updatedTask, updatedAt: getMexicaliISO() } : t));
  const deleteTask = (taskId: string) => setTasks(prev => prev.filter(t => t.id !== taskId));
  const addClient = (client: Client) => setClients(prev => [...prev, client]);
  const updateClient = (updatedClient: Client) => setClients(prev => prev.map(c => c.id === updatedClient.id ? updatedClient : c));

  const handleArchiveTask = (taskId: string, archive: boolean) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, archived: archive } : t));
  };

  const handleArchiveOrder = (orderId: string, archive: boolean) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, archived: archive } : o));
  };

  const syncArchiveWithCRM = (folio: string, archive: boolean) => {
    if (!folio) return;
    setTasks(prev => prev.map(t => t.folio === folio ? { ...t, archived: archive } : t));
  };

  const handleArchiveOperativeRow = (id: string, type: SubTab, archive: boolean) => {
    let affectedFolio = '';
    const updater = (prev: any[]) => prev.map(r => {
      if (r.id === id) {
        affectedFolio = r.folio;
        return { ...r, archived: archive };
      }
      return r;
    });

    switch(type) {
      case 'studio': setTapizRows(updater); break;
      case 'blinds': setBlindsRows(updater); break;
      case 'linea': setLineaRows(updater); break;
      case 'carpinteria': setCarpRows(updater); break;
      case 'tapiceria': setTapiceriaRows(updater); break;
      case 'lambritech': setLambRows(updater); break;
    }
    if (affectedFolio) syncArchiveWithCRM(affectedFolio, archive);
  };

  const handleArchiveProject = (folio: string, archive: boolean) => {
    setEjecucionRows(prev => prev.map(r => r.folio === folio ? { ...r, archived: archive } : r));
    syncArchiveWithCRM(folio, archive);
  };

  const handleCompleteSale = (newSales: SaleRecord[], newOrders: Order[], inventoryUpdates: InventoryItem[]) => {
    const currentFolio = `SL-${folioCounter}`;
    setFolioCounter(prev => prev + 1);

    const sType = newSales[0]?.saleType;
    const isSinSeguimiento = sType === 'Venta sin seguimiento';

    // 1. Guardar Ventas
    const salesWithFolio = newSales.map(s => ({ ...s, folio: currentFolio }));
    salesWithFolio.forEach(s => setSales(prev => [...prev, s]));

    // 2. Guardar Órdenes
    const ordersWithFolio = newOrders.map(o => ({ ...o, folio: currentFolio }));
    ordersWithFolio.forEach(o => {
      setOrders(prev => [...prev, o]);
      
      if (!isSinSeguimiento) {
        const rowId = Date.now().toString() + Math.random();

        if (o.businessUnit === 'Studio Tapiz') {
          const totalQty = o.items.reduce((sum, item: any) => sum + (item.qty || 0), 0);
          setTapizRows(prev => [{
            id: rowId, folio: currentFolio, asesor: o.advisor || 'N/A', cliente: o.clientName,
            fechaVenta: o.date, fechaEntrega: o.deliveryDate, qty: totalQty,
            solicitarSpecs: null, eta: '', instProgram: '', matEntregado: null, recordatorio: null, cobranza: null, archived: false
          }, ...prev]);
        } else if (o.businessUnit === 'Studio Blinds') {
          setBlindsRows(prev => [{
            id: rowId, folio: currentFolio, asesor: o.advisor || 'N/A', cliente: o.clientName,
            fechaVenta: o.date, prod: 'N/A', levantamiento: null, ordenCerrada: null, 
            eta: '', instProg: '', planchada: '', specs: null, rec: null, cobranza: null, archived: false
          }, ...prev]);
        } else if (o.businessUnit === 'Studio Línea diseño') {
          const proyectoName = (o.items[0] as any)?.proyecto || 'Sin nombre';
          setLineaRows(prev => [{
            id: rowId, folio: currentFolio, asesor: o.advisor || 'N/A', cliente: o.clientName,
            proyecto: proyectoName, levant: null, diseno: null, pptx: null, coti: null, 
            presentacion: '', cobranza: null, archived: false
          }, ...prev]);
        } else if (o.businessUnit === 'Studio Taller Carpintería') {
          setCarpRows(prev => [{
            id: rowId, folio: currentFolio, asesor: o.advisor || 'N/A', cliente: o.clientName,
            specsModelo: null, bom1: null, levantam: null, inicioModelo: null, revKarla1: null, revLarry1: null,
            modeloFinal: null, revCompaneras: null, revKarla2: null, revLarry2: null, bom2: null, inicioPianos: null,
            revKL1: null, pianosFin: null, revKL2: null, anticipo: null, diasSpecs: null, diasAnti: null, diasPianos: null,
            etd: null, cloud: null, revKL3: null, envPago: null, pagado: null, recepcion: null, confirmar: null, notes: '', archived: false
          }, ...prev]);
        } else if (o.businessUnit === 'Studio Taller Tapicería') {
          setTapiceriaRows(prev => [{
            id: rowId, folio: currentFolio, asesor: o.advisor || 'N/A', cliente: o.clientName,
            levantamiento: null, telaFabrica: null, planoAprov: null, revisionKarla: null,
            especial: null, carpi: null, fechaAnticipo: o.date, fechaEntrega: o.deliveryDate, etapa: '', archived: false
          }, ...prev]);
        } else if (o.businessUnit === 'Lambritech') {
          const qtyStr = o.items.map((i: any) => `${i.product} x${i.qty}`).join(', ');
          setLambRows(prev => [{
            id: rowId, folio: currentFolio, asesor: o.advisor || 'N/A', cliente: o.clientName,
            fechaVenta: o.date, qty: qtyStr, specsSolicitar: null, instProgr: '', 
            specsInsta: null, recoleccion: null, recordator: null, cobranza: null, archived: false
          }, ...prev]);
        }
      }
    });

    if (!isSinSeguimiento && sType && ['Venta Microproyecto', 'Venta Proyecto', 'Venta MacroProyecto'].includes(sType)) {
      const units = Array.from(new Set(salesWithFolio.map(s => s.businessUnit)));
      setEjecucionRows(prev => [{
        id: Date.now().toString(),
        folio: currentFolio,
        asesor: salesWithFolio[0].advisor,
        cliente: salesWithFolio[0].clientName,
        saleType: sType,
        units: units,
        status: 'Iniciado',
        deliveryDate: salesWithFolio[0].deliveryDate,
        archived: false
      }, ...prev]);
    }

    inventoryUpdates.forEach(i => handleUpdateInventory(i, 'subtract'));
    const totalDebt = salesWithFolio.reduce((sum, s) => sum + s.totalLiquidation, 0);
    const unitsSummary = Array.from(new Set(salesWithFolio.map(s => s.businessUnit))).join(', ');
    return { folio: currentFolio, totalDebt, unitsSummary };
  };

  const handleUpdateTapizRow = (updatedRow: TapizRow) => setTapizRows(prev => prev.map(r => r.id === updatedRow.id ? updatedRow : r));
  const handleUpdateBlindsRow = (updatedRow: BlindsRow) => setBlindsRows(prev => prev.map(r => r.id === updatedRow.id ? updatedRow : r));
  const handleUpdateLineaRow = (updatedRow: StudioLineaRow) => setLineaRows(prev => prev.map(r => r.id === updatedRow.id ? updatedRow : r));
  const handleUpdateEjecucionRow = (updatedRow: StudioEjecucionRow) => setEjecucionRows(prev => prev.map(r => r.id === updatedRow.id ? updatedRow : r));
  const handleUpdateCarpRow = (updatedRow: CarpRow) => setCarpRows(prev => prev.map(r => r.id === updatedRow.id ? updatedRow : r));
  const handleUpdateTapiceriaRow = (updatedRow: TapiceriaRow) => setTapiceriaRows(prev => prev.map(r => r.id === updatedRow.id ? updatedRow : r));
  const handleUpdateLambRow = (updatedRow: LambRow) => setLambRows(prev => prev.map(r => r.id === updatedRow.id ? updatedRow : r));

  const handleUpdateInventory = (item: InventoryItem, mode: 'add' | 'subtract' | 'set') => {
    setInventory(prev => {
      const existing = prev.find(i => i.id === item.id || i.name === item.name);
      if (existing) {
        let newStock = existing.stock;
        if (mode === 'add') newStock += (item.stock || 0);
        if (mode === 'subtract') newStock -= (item.stock || 0);
        if (mode === 'set') newStock = item.stock;
        return prev.map(i => i.id === existing.id ? { ...i, stock: newStock, lastUpdated: getMexicaliISO() } : i);
      } else {
        return [...prev, { ...item, lastUpdated: getMexicaliISO() }];
      }
    });
  };

  const MainTab = ({ id, label, icon: Icon }: { id: MainView, label: string, icon: any }) => (
    <button onClick={() => setMainView(id)} className={`flex items-center gap-2 px-4 py-1.5 rounded-sm text-xs font-bold uppercase tracking-wide transition-all ${mainView === id ? 'bg-white text-gray-900 shadow-sm border border-gray-100' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-200/50'}`}>
      <Icon className="w-4 h-4" /> {label}
    </button>
  );

  const SubTabButton = ({ id, label, icon: Icon }: { id: SubTab, label: string, icon: any }) => (
    <button 
      onClick={() => setActiveSubTab(id)} 
      className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-[10px] font-black uppercase tracking-widest transition-all ${activeSubTab === id ? `${BRAND_THEMES[id].accent} text-white shadow-md` : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'}`}
    >
      <Icon className="w-3.5 h-3.5" /> {label}
    </button>
  );

  const currentTheme = mainView === 'operations' ? BRAND_THEMES[activeSubTab] : BRAND_THEMES['general'];

  return (
    <AIServiceContext.Provider value={ai}>
      <div className="flex flex-col h-screen overflow-hidden bg-[#f8f9fa] text-slate-800 font-sans selection:bg-gray-200">
        <Header brandColor={currentTheme.color} brandName={currentTheme.name} brandSubtitle={mainView !== 'operations' ? mainView : undefined} />
        <div className="bg-white px-6 pt-4 pb-0 border-b border-gray-100/50 shrink-0">
          <div className="flex flex-wrap p-1 bg-gray-100/80 rounded-md w-fit mb-2 gap-1">
            <MainTab id="today" label="HOY" icon={CalendarClock} />
            <MainTab id="crm" label="CRM" icon={LayoutDashboard} />
            <MainTab id="operations" label="Tableros" icon={Briefcase} />
            <MainTab id="clients" label="Clientes" icon={Users} />
            <MainTab id="orders" label="Órdenes" icon={ShoppingCart} />
            <MainTab id="sales" label="Ventas" icon={TrendingUp} />
            <MainTab id="inventory" label="Inventarios" icon={Package} />
            <MainTab id="calendar" label="Calendario" icon={Calendar} />
            <MainTab id="archive" label="Archivo" icon={Archive} />
          </div>
          {mainView === 'operations' && (
            <div className="flex gap-2 py-3 border-t border-gray-50 mt-1 overflow-x-auto no-scrollbar">
              <SubTabButton id="ejecucion" label="Ejecución" icon={Rocket} />
              <SubTabButton id="studio" label="Tapiz" icon={Table} />
              <SubTabButton id="blinds" label="Blinds" icon={Blinds} />
              <SubTabButton id="linea" label="Línea diseño" icon={PenTool} />
              <SubTabButton id="tapiceria" label="Taller Tapicería" icon={Sofa} />
              <SubTabButton id="carpinteria" label="Taller Carpintería" icon={Hammer} />
              <SubTabButton id="lambritech" label="Lambritech" icon={PanelLeft} />
            </div>
          )}
        </div>
        <main className="flex-1 overflow-x-auto overflow-y-hidden p-4 md:p-6 bg-[#f4f4f5]">
          {mainView === 'today' && <TodayView orders={orders.filter(o=>!o.archived)} tasks={tasks.filter(t=>!t.archived)} sales={sales} tapizRows={tapizRows.filter(r=>!r.archived)} />}
          {mainView === 'crm' && (
            <Board 
              tasks={tasks.filter(t => !t.archived)} 
              clients={clients} 
              orders={orders} 
              sales={sales} 
              inventory={inventory} 
              onTaskMove={updateTaskStatus} 
              onTaskAdd={addTask} 
              onTaskUpdate={updateTask} 
              onTaskDelete={deleteTask} 
              onCompleteSale={handleCompleteSale} 
              onUpdateInventory={handleUpdateInventory}
              onArchiveTask={(id) => handleArchiveTask(id, true)}
            />
          )}
          {mainView === 'inventory' && <InventoryView inventory={inventory} onUpdateInventory={handleUpdateInventory} />}
          {mainView === 'operations' && (
            <>
              {activeSubTab === 'ejecucion' && <StudioEjecucionTable rows={ejecucionRows.filter(r=>!r.archived)} onUpdateRow={handleUpdateEjecucionRow} onArchiveRow={(f) => handleArchiveProject(f, true)} />}
              {activeSubTab === 'studio' && <StudioTapizTable rows={tapizRows.filter(r=>!r.archived)} onUpdateRow={handleUpdateTapizRow} onArchiveRow={(id) => handleArchiveOperativeRow(id, 'studio', true)} />}
              {activeSubTab === 'blinds' && <StudioBlindsTable rows={blindsRows.filter(r=>!r.archived)} onUpdateRow={handleUpdateBlindsRow} onArchiveRow={(id) => handleArchiveOperativeRow(id, 'blinds', true)} />}
              {activeSubTab === 'linea' && <StudioLineaTable rows={lineaRows.filter(r=>!r.archived)} onUpdateRow={handleUpdateLineaRow} onArchiveRow={(id) => handleArchiveOperativeRow(id, 'linea', true)} />}
              {activeSubTab === 'tapiceria' && <StudioTapiceriaTable rows={tapiceriaRows.filter(r=>!r.archived)} onUpdateRow={handleUpdateTapiceriaRow} onArchiveRow={(id) => handleArchiveOperativeRow(id, 'tapiceria', true)} />}
              {activeSubTab === 'carpinteria' && <StudioCarpinteriaTable rows={carpRows.filter(r=>!r.archived)} onUpdateRow={handleUpdateCarpRow} onArchiveRow={(id) => handleArchiveOperativeRow(id, 'carpinteria', true)} />}
              {activeSubTab === 'lambritech' && <LambritechTable rows={lambRows.filter(r=>!r.archived)} onUpdateRow={handleUpdateLambRow} onArchiveRow={(id) => handleArchiveOperativeRow(id, 'lambritech', true)} />}
            </>
          )}
          {mainView === 'clients' && <ClientsTable clients={clients} onAddClient={addClient} onUpdateClient={updateClient} />}
          {mainView === 'orders' && <OrdersView orders={orders.filter(o=>!o.archived)} onArchiveOrder={(id) => handleArchiveOrder(id, true)} />}
          {mainView === 'sales' && <SalesView sales={sales} orders={orders} onDirectSaleClick={() => setIsDirectSaleModalOpen(true)} />}
          {mainView === 'calendar' && <CalendarView orders={orders.filter(o=>!o.archived)} tapizRows={tapizRows.filter(r=>!r.archived)} />}
          {mainView === 'archive' && (
            <ArchiveView 
              tasks={tasks} 
              orders={orders} 
              ejecucionRows={ejecucionRows} 
              tapizRows={tapizRows} 
              blindsRows={blindsRows} 
              lineaRows={lineaRows} 
              carpRows={carpRows} 
              tapiceriaRows={tapiceriaRows} 
              lambRows={lambRows}
              onRestoreTask={(id) => handleArchiveTask(id, false)}
              onRestoreOrder={(id) => handleArchiveOrder(id, false)}
              onRestoreProject={(f) => handleArchiveProject(f, false)}
              onRestoreOperativeRow={(id, type) => handleArchiveOperativeRow(id, type, false)}
            />
          )}
        </main>
        {isDirectSaleModalOpen && (
          <SaleModal
            task={{
              id: Date.now().toString(),
              title: 'Venta sin seguimiento', 
              company: '', 
              product: 'Venta Directa',
              advisor: '', 
              amount: 0,
              stage: Stage.CERRADOS, 
              priority: Priority.MEDIUM,
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString()
            }}
            inventory={inventory}
            clients={clients}
            onClose={() => setIsDirectSaleModalOpen(false)}
            onComplete={(s, o, i) => {
              handleCompleteSale(s, o, i);
              setIsDirectSaleModalOpen(false);
            }}
          />
        )}
      </div>
    </AIServiceContext.Provider>
  );
}
