
import React, { useMemo } from 'react';
import { Order, Task, SaleRecord, Stage, TapizRow } from '../types';
import { CalendarClock, Truck, CheckCircle2, DollarSign, AlertCircle, Clock, Info, User } from 'lucide-react';
import { getMexicaliDate, getMexicaliNow } from '../utils/mexicaliTime';

interface TodayViewProps {
  orders: Order[];
  tasks: Task[];
  sales: SaleRecord[];
  tapizRows?: TapizRow[];
}

const DeliveryCard: React.FC<{ title: string; subtitle: string; unit: string; type: 'order' | 'installation' }> = ({ title, subtitle, unit, type }) => (
  <div className={`p-4 rounded-xl border shadow-sm flex flex-col gap-2 mb-3 transition-all ${
    type === 'installation' 
      ? 'bg-yellow-50/50 border-yellow-100 hover:border-yellow-300' 
      : 'bg-white border-gray-100 hover:border-blue-200 shadow-blue-900/5'
  }`}>
    <div className="flex justify-between items-start">
      <span className="font-black text-gray-900 text-xs uppercase tracking-tight truncate">{title}</span>
      <span className={`text-[8px] px-2 py-0.5 rounded-full font-black uppercase tracking-widest border ${
        type === 'installation'
          ? 'bg-yellow-100 text-yellow-700 border-yellow-200'
          : 'bg-blue-50 text-blue-700 border-blue-100'
      }`}>
          {type === 'installation' ? 'Instalación' : unit.replace('Studio ', '')}
      </span>
    </div>
    <div className="text-[10px] text-gray-500 font-bold uppercase tracking-wide opacity-70">
       {subtitle}
    </div>
  </div>
);

export const TodayView: React.FC<TodayViewProps> = ({ orders, tasks, sales, tapizRows = [] }) => {
  const todayStr = getMexicaliDate();
  const mexicaliNow = getMexicaliNow();
  const todayTime = mexicaliNow.getTime();
  
  const tomorrow = new Date(mexicaliNow);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowStr = tomorrow.toISOString().split('T')[0];

  const currentMonth = mexicaliNow.getMonth();
  const currentYear = mexicaliNow.getFullYear();

  // Filtrado de Actividad
  const combinedToday = useMemo(() => {
    const list: any[] = [];
    orders.filter(o => o.deliveryDate === todayStr).forEach(o => list.push({ ...o, _type: 'order' }));
    tapizRows.filter(r => r.instProgram === todayStr).forEach(r => list.push({ ...r, _type: 'installation' }));
    return list;
  }, [orders, tapizRows, todayStr]);

  const combinedTomorrow = useMemo(() => {
    const list: any[] = [];
    orders.filter(o => o.deliveryDate === tomorrowStr).forEach(o => list.push({ ...o, _type: 'order' }));
    tapizRows.filter(r => r.instProgram === tomorrowStr).forEach(r => list.push({ ...r, _type: 'installation' }));
    return list;
  }, [orders, tapizRows, tomorrowStr]);

  // Recordatorios Dinámicos Studio Tapiz
  const tapizReminders = useMemo(() => {
    const list: any[] = [];
    const MS_PER_HOUR = 60 * 60 * 1000;
    const MS_PER_DAY = 24 * MS_PER_HOUR;

    tapizRows.forEach(row => {
      const saleDateStr = row.fechaVenta;
      const installDateStr = row.instProgram;
      
      const saleDate = saleDateStr ? new Date(saleDateStr).getTime() : 0;
      const installDate = installDateStr ? new Date(installDateStr).getTime() : 0;

      // 1. Recordar instalación (24h antes)
      if (installDate && (installDate - todayTime) <= MS_PER_DAY && (installDate - todayTime) > 0) {
        if (row.recordatorio === null) {
          list.push({
            id: `tapiz-install-${row.id}`,
            title: `Recordar a ${row.cliente} instalación de Papel Tapiz`,
            type: 'system',
            priority: 'Alta',
            company: 'Studio Tapiz',
            advisor: row.asesor,
            stage: 'Instalación Próxima'
          });
        }
      }

      // 2. Recordar enviar specs (24h después de venta)
      if (saleDate && (todayTime - saleDate) >= MS_PER_DAY) {
        if (row.solicitarSpecs === null) {
          list.push({
            id: `tapiz-specs-${row.id}`,
            title: `recordar a ${row.cliente} enviar specs de tapiz`,
            type: 'system',
            priority: 'Media',
            company: 'Studio Tapiz',
            advisor: row.asesor,
            stage: 'Pendiente Specs'
          });
        }
      }

      // 3. Programar instalación
      if (row.solicitarSpecs !== null && !row.instProgram) {
        list.push({
          id: `tapiz-schedule-${row.id}`,
          title: `Programar instalación de ${row.cliente} de papel tapiz`,
          type: 'system',
          priority: 'Alta',
          company: 'Studio Tapiz',
          advisor: row.asesor,
          stage: 'Agendar'
        });
      }

      // 4. Cobrar Papel Tapiz (24h después de Instalación Programada)
      if (installDate && (todayTime - installDate) >= MS_PER_DAY) {
        if (row.cobranza === null) {
           list.push({
            id: `tapiz-collect-${row.id}`,
            title: `Cobrar a ${row.cliente} Papel Tapiz`,
            type: 'system',
            priority: 'Urgente',
            company: 'Studio Tapiz',
            advisor: row.asesor,
            stage: 'Liquidación'
          });
        }
      }
    });

    return list;
  }, [tapizRows, todayTime]);

  const groupedTasks = useMemo(() => {
    const userTasks = tasks.filter(t => [Stage.PROSPECTOS, Stage.COTIZADOS, Stage.EN_LA_MIRA].includes(t.stage));
    const all = [...tapizReminders, ...userTasks];
    const groups: Record<string, any[]> = {};
    all.forEach(task => {
      const key = task.advisor || 'Sin Asesor';
      if (!groups[key]) groups[key] = [];
      groups[key].push(task);
    });
    return Object.entries(groups).sort(([a], [b]) => a.localeCompare(b));
  }, [tasks, tapizReminders]);

  const monthlyIncome = useMemo(() => {
    return sales
      .filter(s => {
        const d = new Date(s.saleDate);
        return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
      })
      .reduce((acc, curr) => acc + curr.totalAdvance, 0);
  }, [sales, currentMonth, currentYear]);

  const formatMoney = (amount: number) => {
    return new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(amount);
  };

  return (
    <div className="h-full flex flex-col gap-8 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 shrink-0">
             <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
                <div>
                    <p className="text-gray-400 text-[9px] font-black uppercase tracking-widest mb-1">Ingresos Reales (Anticipos)</p>
                    <p className="text-2xl font-black text-gray-900 leading-none">{formatMoney(monthlyIncome)}</p>
                </div>
                <div className="h-10 w-10 bg-green-50 rounded-full flex items-center justify-center text-green-600">
                    <DollarSign className="w-5 h-5" />
                </div>
             </div>
        </div>

        <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-8 min-h-0">
            <div className="flex flex-col bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
                <div className="p-4 border-b border-gray-100 bg-gray-50/30 flex items-center gap-2">
                    <Truck className="w-4 h-4 text-blue-600" />
                    <h3 className="font-black text-gray-800 text-[10px] uppercase tracking-widest">Actividad Hoy</h3>
                </div>
                <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
                    {combinedToday.length === 0 ? (
                      <p className="text-[10px] text-gray-400 font-bold text-center py-10 uppercase tracking-widest">Sin actividad hoy</p>
                    ) : combinedToday.map((item, i) => (
                        <DeliveryCard key={i} type={item._type} title={item._type === 'installation' ? item.cliente : item.clientName} subtitle={item.asesor || item.advisor} unit={item.businessUnit || 'Studio Tapiz'} />
                    ))}
                </div>
            </div>

            <div className="flex flex-col bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
                <div className="p-4 border-b border-gray-100 bg-gray-50/30 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-indigo-600" />
                    <h3 className="font-black text-gray-800 text-[10px] uppercase tracking-widest">Actividad Mañana</h3>
                </div>
                <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
                    {combinedTomorrow.length === 0 ? (
                      <p className="text-[10px] text-gray-400 font-bold text-center py-10 uppercase tracking-widest">Sin actividad mañana</p>
                    ) : combinedTomorrow.map((item, i) => (
                        <DeliveryCard key={i} type={item._type} title={item._type === 'installation' ? item.cliente : item.clientName} subtitle={item.asesor || item.advisor} unit={item.businessUnit || 'Studio Tapiz'} />
                    ))}
                </div>
            </div>

            <div className="flex flex-col bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
                <div className="p-4 border-b border-gray-100 bg-gray-900 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 text-orange-400" />
                        <h3 className="font-black text-white text-[10px] uppercase tracking-widest">Pendientes por Asesor</h3>
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto custom-scrollbar">
                    {groupedTasks.length === 0 ? (
                      <p className="text-[10px] text-gray-400 font-bold text-center py-10 uppercase tracking-widest">Todo al día</p>
                    ) : groupedTasks.map(([advisor, advisorTasks]) => (
                        <div key={advisor} className="mb-0 border-b border-gray-50 last:border-0">
                            <div className="bg-gray-50 px-4 py-2 flex items-center justify-between sticky top-0 z-10 border-b border-gray-100">
                                <span className="text-[10px] font-black text-gray-900 uppercase tracking-widest">{advisor}</span>
                                <span className="text-[10px] font-bold text-gray-400">{advisorTasks.length}</span>
                            </div>
                            <div className="divide-y divide-gray-50">
                                {advisorTasks.map(t => (
                                    <div key={t.id} className={`p-4 hover:bg-gray-50 transition-all border-l-4 ${t.type === 'system' ? 'border-blue-500 bg-blue-50/5' : 'border-gray-200'}`}>
                                        <div className="flex justify-between items-start gap-3">
                                            <span className="font-bold text-gray-800 text-[11px] uppercase tracking-tight leading-snug">{t.title}</span>
                                            {t.type === 'system' && <Info className="w-3 h-3 text-blue-500 shrink-0 mt-0.5" />}
                                        </div>
                                        <div className="flex justify-between items-center mt-2">
                                            <span className="text-[8px] font-black uppercase text-gray-400 tracking-widest">{t.company}</span>
                                            <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded-full ${t.priority === 'Alta' || t.priority === 'Urgente' ? 'text-red-600 bg-red-50' : 'text-gray-400 bg-gray-50'}`}>
                                                {t.priority}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </div>
  );
};
