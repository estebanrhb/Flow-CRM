
import React, { useState } from 'react';
import { Order, TapizRow } from '../types';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';
import { getMexicaliNow } from '../utils/mexicaliTime';

interface CalendarViewProps {
  orders: Order[];
  tapizRows?: TapizRow[];
}

const DAYS_ES = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
const MONTHS_ES = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
];

const UNIT_COLORS: Record<string, string> = {
  'Studio Tapiz': 'bg-yellow-100 text-yellow-800 border-yellow-200',
  'Studio Blinds': 'bg-slate-100 text-slate-800 border-slate-200',
  'Lambritech': 'bg-emerald-100 text-emerald-800 border-emerald-200',
  'Studio Taller Tapicería': 'bg-orange-100 text-orange-800 border-orange-200',
  'Studio Taller Carpintería': 'bg-orange-100 text-orange-800 border-orange-200',
  'default': 'bg-blue-100 text-blue-800 border-blue-200'
};

export const CalendarView: React.FC<CalendarViewProps> = ({ orders, tapizRows = [] }) => {
  const mexNow = getMexicaliNow();
  const [baseDate, setBaseDate] = useState(mexNow);

  const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

  const handlePrev = () => {
    setBaseDate(new Date(baseDate.getFullYear(), baseDate.getMonth() - 1, 1));
  };

  const handleNext = () => {
    setBaseDate(new Date(baseDate.getFullYear(), baseDate.getMonth() + 1, 1));
  };

  const renderMonth = (offset: number) => {
    const year = baseDate.getFullYear();
    const monthIndex = baseDate.getMonth() + offset;
    
    const dateCursor = new Date(year, monthIndex, 1);
    const currentYear = dateCursor.getFullYear();
    const currentMonth = dateCursor.getMonth();

    const daysInMonth = getDaysInMonth(currentYear, currentMonth);
    const startDay = getFirstDayOfMonth(currentYear, currentMonth);
    
    const days = [];
    for (let i = 0; i < startDay; i++) {
      days.push(<div key={`pad-${i}`} className="h-20 md:h-24 bg-gray-50/30 border-b border-r border-gray-100"></div>);
    }

    const mexTodayStr = new Intl.DateTimeFormat('sv-SE', { 
      timeZone: 'America/Tijuana',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).format(new Date());

    for (let day = 1; day <= daysInMonth; day++) {
      const dateString = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      
      const dayOrders = orders.filter(o => o.deliveryDate === dateString);
      const dayETAs = tapizRows.filter(r => r.eta === dateString);
      
      const isToday = mexTodayStr === dateString;

      days.push(
        <div key={day} className={`h-20 md:h-24 border-b border-r border-gray-100 p-1 relative group hover:bg-gray-50 transition-colors ${isToday ? 'bg-blue-50/30' : 'bg-white'}`}>
          <div className="flex justify-between items-start mb-0.5">
             <span className={`text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full ${isToday ? 'bg-blue-600 text-white' : 'text-gray-700'}`}>
               {day}
             </span>
          </div>
          <div className="flex flex-col gap-0.5 overflow-y-auto max-h-[calc(100%-18px)] custom-scrollbar">
            {dayOrders.map(order => {
                const colorClass = UNIT_COLORS[order.businessUnit] || UNIT_COLORS['default'];
                return (
                    <div key={`order-${order.id}`} className={`text-[8px] md:text-[9px] px-1 py-0.5 rounded border ${colorClass} truncate cursor-pointer shadow-sm leading-tight`}>
                        <span className="font-bold block truncate">{order.clientName}</span>
                    </div>
                );
            })}
            {dayETAs.map(row => {
                const colorClass = UNIT_COLORS['Studio Tapiz'];
                return (
                    <div key={`eta-${row.id}`} className={`text-[8px] md:text-[9px] px-1 py-0.5 rounded border border-dashed ${colorClass} truncate cursor-pointer shadow-sm leading-tight`}>
                        <span className="text-[7px] uppercase font-bold opacity-60">ETA:</span>
                        <span className="font-bold block truncate">{row.cliente}</span>
                    </div>
                );
            })}
          </div>
        </div>
      );
    }

    return (
      <div className="flex flex-col bg-white rounded-xl shadow-md border border-gray-200 overflow-visible h-fit">
        <div className="p-4 bg-gray-50 border-b border-gray-200 flex justify-between items-center rounded-t-xl">
            <h3 className="font-black text-gray-800 text-sm uppercase tracking-widest">
                {MONTHS_ES[currentMonth]} <span className="text-gray-400">{currentYear}</span>
            </h3>
        </div>
        <div className="grid grid-cols-7 bg-gray-50 border-b border-gray-100">
            {DAYS_ES.map(d => (
                <div key={d} className="py-2 text-center text-[9px] font-black text-gray-400 uppercase tracking-tighter">{d}</div>
            ))}
        </div>
        <div className="grid grid-cols-7 border-l border-gray-100">
            {days}
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col h-full space-y-6">
        <div className="flex justify-between items-center bg-white p-5 rounded-2xl shadow-sm border border-gray-200 shrink-0">
            <h2 className="text-sm font-black text-gray-900 uppercase tracking-widest flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shadow-inner">
                   <CalendarIcon className="w-5 h-5" />
                </div>
                Entregas Programadas
            </h2>
            <div className="flex gap-2">
                <button onClick={handlePrev} className="p-2.5 hover:bg-gray-100 rounded-xl border border-gray-200 text-gray-400 transition-colors shadow-sm">
                    <ChevronLeft className="w-5 h-5" />
                </button>
                <button onClick={() => setBaseDate(getMexicaliNow())} className="px-5 py-2.5 hover:bg-gray-900 hover:text-white rounded-xl border border-gray-200 text-[10px] font-black uppercase tracking-widest transition-all shadow-sm">
                    Hoy
                </button>
                <button onClick={handleNext} className="p-2.5 hover:bg-gray-100 rounded-xl border border-gray-200 text-gray-400 transition-colors shadow-sm">
                    <ChevronRight className="w-5 h-5" />
                </button>
            </div>
        </div>

        <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-8 min-h-0 overflow-y-auto pb-32 custom-scrollbar px-1">
            {renderMonth(0)}
            {renderMonth(1)}
        </div>
    </div>
  );
};
