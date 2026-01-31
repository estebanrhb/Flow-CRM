
import React, { useState, useMemo } from 'react';
import { SaleRecord, Order } from '../types';
import { 
  DollarSign, PlusCircle, LayoutGrid, Box, TrendingUp, 
  Drill, Package, BarChart3, LineChart, Calendar, 
  User, Briefcase, ChevronDown, Download, Sparkles 
} from 'lucide-react';
import { useAIService } from '../services/geminiService';

interface SalesViewProps {
  sales: SaleRecord[];
  orders?: Order[];
  onDirectSaleClick?: () => void;
}

type ReportType = 'general' | 'unit' | 'advisor';
type TimeScale = 'daily' | 'monthly' | 'yearly';

export const SalesView: React.FC<SalesViewProps> = ({ sales, orders = [], onDirectSaleClick }) => {
  const [activeTab, setActiveTab] = useState<'analytics' | 'lambritech' | 'transactions'>('analytics');
  const [reportType, setReportType] = useState<ReportType>('unit');
  const [timeScale, setTimeScale] = useState<TimeScale>('monthly');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  
  const ai = useAIService();

  const formatMoney = (amount: number) => {
    return new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(amount);
  };

  // --- Lógica de Agregación de Datos para BI ---
  const reportData = useMemo(() => {
    const dataMap: Record<string, number> = {};
    
    sales.forEach(sale => {
      let key = '';
      const date = new Date(sale.saleDate);
      
      // Determinar Key por Categoría vs Tiempo
      if (reportType === 'unit') {
        key = sale.businessUnit;
      } else if (reportType === 'advisor') {
        key = sale.advisor;
      } else {
        // Escala Temporal General
        if (timeScale === 'daily') key = sale.saleDate;
        else if (timeScale === 'monthly') key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
        else key = `${date.getFullYear()}`;
      }

      dataMap[key] = (dataMap[key] || 0) + sale.totalAdvance;
    });

    return Object.entries(dataMap)
      .map(([label, value]) => ({ label, value }))
      .sort((a, b) => a.label.localeCompare(b.label));
  }, [sales, reportType, timeScale]);

  const totalRevenue = sales.reduce((sum, s) => sum + s.totalAdvance, 0);
  const avgTicket = sales.length > 0 ? totalRevenue / sales.length : 0;
  const topSegment = reportData.length > 0 ? [...reportData].sort((a, b) => b.value - a.value)[0] : { label: 'N/A', value: 0 };

  // --- Renderizado de Gráficas Custom (Zero Libs) ---
  const maxValue = Math.max(...reportData.map(d => d.value), 1);

  const renderBarChart = () => (
    <div className="flex items-end gap-3 md:gap-6 h-64 px-4 pt-10 border-b border-l border-gray-100 mt-8">
      {reportData.map((d, i) => (
        <div key={i} className="flex-1 flex flex-col items-center group relative">
          <div className="absolute bottom-full mb-2 bg-gray-900 text-white text-[9px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10 font-bold shadow-xl">
            {formatMoney(d.value)}
          </div>
          <div 
            className="w-full bg-indigo-500 rounded-t-lg transition-all duration-700 hover:bg-indigo-600 shadow-sm"
            style={{ height: `${(d.value / maxValue) * 100}%`, minHeight: '4px' }}
          ></div>
          <span className="text-[8px] md:text-[9px] font-black text-gray-400 mt-3 uppercase truncate w-full text-center tracking-tighter transform md:-rotate-12">
            {d.label.length > 15 ? d.label.substring(0, 12) + '...' : d.label}
          </span>
        </div>
      ))}
    </div>
  );

  const renderLineChart = () => {
    if (reportData.length < 2) return (
      <div className="h-64 flex flex-col items-center justify-center text-gray-300 italic text-[10px] uppercase font-black tracking-widest gap-2">
        <LineChart className="w-8 h-8 opacity-20" />
        Datos insuficientes para tendencia lineal
      </div>
    );

    const points = reportData.map((d, i) => {
      const x = (i / (reportData.length - 1)) * 100;
      const y = 100 - (d.value / maxValue) * 100;
      return `${x},${y}`;
    }).join(' ');

    return (
      <div className="relative h-64 w-full pt-10 mt-8 px-10">
        <svg className="w-full h-full overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none">
          {[0, 25, 50, 75, 100].map(v => (
            <line key={v} x1="0" y1={v} x2="100" y2={v} stroke="#f3f4f6" strokeWidth="0.5" strokeDasharray="2,2" />
          ))}
          <polyline
            fill="none"
            stroke="#6366f1"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={points}
            className="drop-shadow-[0_4px_8px_rgba(99,102,241,0.4)]"
          />
          {reportData.map((d, i) => {
            const x = (i / (reportData.length - 1)) * 100;
            const y = 100 - (d.value / maxValue) * 100;
            return (
              <g key={i} className="group cursor-pointer">
                <circle cx={x} cy={y} r="1.5" fill="white" stroke="#6366f1" strokeWidth="1" className="group-hover:r-3 transition-all" />
                <foreignObject x={x-15} y={y-12} width="30" height="10" className="opacity-0 group-hover:opacity-100 transition-opacity">
                   <div className="bg-gray-900 text-white text-[6px] text-center rounded py-0.5 font-bold">{formatMoney(d.value)}</div>
                </foreignObject>
              </g>
            );
          })}
        </svg>
        <div className="flex justify-between mt-6">
          {reportData.map((d, i) => (
            <span key={i} className="text-[8px] font-black text-gray-400 uppercase tracking-tighter">
              {d.label}
            </span>
          ))}
        </div>
      </div>
    );
  };

  const runAiAnalysis = async () => {
    if (!ai) return;
    setIsAiLoading(true);
    try {
      const prompt = `Analiza estos datos de ventas: Total ${formatMoney(totalRevenue)}, Ticket promedio ${formatMoney(avgTicket)}. 
      Mejor segmento/periodo: ${topSegment.label} con ${formatMoney(topSegment.value)}. 
      Dame un consejo de negocio estratégico de máximo 3 lineas para mejorar la facturación este mes.`;
      
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt
      });
      setAiAnalysis(response.text || "Análisis no disponible.");
    } catch (e) {
      setAiAnalysis("Error conectando con la inteligencia de negocio.");
    } finally {
      setIsAiLoading(false);
    }
  };

  // --- Reporte Lambritech ---
  const lambritechDetails = useMemo(() => {
    const lines: any[] = [];
    let totalMat = 0, totalInst = 0, totalPieces = 0;
    orders.filter(o => o.businessUnit === 'Lambritech' && !o.archived).forEach(order => {
      const relatedSale = sales.find(s => s.folio === order.folio && s.businessUnit === 'Lambritech');
      order.items.forEach((item: any) => {
        lines.push({ folio: order.folio, date: order.date, client: order.clientName, advisor: order.advisor, product: item.product, qty: item.qty, price: item.unitPrice || 0, subtotal: item.subtotal || 0 });
        totalMat += (item.subtotal || 0);
        totalPieces += (item.qty || 0);
      });
      if (relatedSale) totalInst += (relatedSale.totalQuotedInstall || 0);
    });
    return { lines, totalMat, totalInst, totalPieces };
  }, [orders, sales]);

  return (
    <div className="flex flex-col h-full bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="flex border-b border-gray-200 bg-white sticky top-0 z-30 overflow-x-auto no-scrollbar">
        {[
          { id: 'analytics', label: 'Dashboard BI', icon: BarChart3 },
          { id: 'transactions', label: 'Bitácora de Ventas', icon: LayoutGrid },
          { id: 'lambritech', label: 'Métricas Lambritech', icon: Box }
        ].map(tab => (
          <button 
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-8 py-4 text-[10px] font-black uppercase tracking-widest border-b-2 transition-all flex items-center gap-2 whitespace-nowrap ${activeTab === tab.id ? 'border-indigo-600 text-indigo-700 bg-indigo-50/30' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
          >
            <tab.icon className="w-4 h-4" /> {tab.label}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar bg-gray-50/20">
        {activeTab === 'analytics' && (
          <div className="p-4 md:p-8 space-y-8 animate-in fade-in duration-500">
            {/* Filter Hub */}
            <div className="flex flex-wrap items-center justify-between gap-6 bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm">
               <div className="flex flex-wrap gap-6">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[8px] font-black text-gray-400 uppercase tracking-widest ml-1">Segmentación</label>
                    <div className="flex bg-gray-100 p-1 rounded-xl">
                      {(['general', 'unit', 'advisor'] as ReportType[]).map(t => (
                        <button 
                          key={t}
                          onClick={() => setReportType(t)}
                          className={`px-4 py-1.5 rounded-lg text-[9px] font-black uppercase transition-all ${reportType === t ? 'bg-white text-indigo-700 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
                        >
                          {t === 'general' ? 'Global' : t === 'unit' ? 'Unidad' : 'Asesor'}
                        </button>
                      ))}
                    </div>
                  </div>
                  {reportType === 'general' && (
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[8px] font-black text-gray-400 uppercase tracking-widest ml-1">Escala de Tiempo</label>
                      <div className="flex bg-gray-100 p-1 rounded-xl">
                        {(['daily', 'monthly', 'yearly'] as TimeScale[]).map(s => (
                          <button 
                            key={s}
                            onClick={() => setTimeScale(s)}
                            className={`px-4 py-1.5 rounded-lg text-[9px] font-black uppercase transition-all ${timeScale === s ? 'bg-white text-indigo-700 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
                          >
                            {s === 'daily' ? 'Diario' : s === 'monthly' ? 'Mensual' : 'Anual'}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
               </div>
               
               <button 
                onClick={runAiAnalysis}
                disabled={isAiLoading}
                className="flex items-center gap-2 bg-indigo-900 text-white px-6 py-2.5 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-indigo-100 active:scale-95 transition-all disabled:opacity-50 group"
               >
                 <Sparkles className={`w-4 h-4 text-indigo-300 ${isAiLoading ? 'animate-spin' : 'group-hover:scale-110'}`} />
                 {isAiLoading ? 'Pensando...' : 'Consultar Asistente BI'}
               </button>
            </div>

            {/* AI Strategic Note */}
            {aiAnalysis && (
              <div className="bg-indigo-50 border-2 border-indigo-100 p-6 rounded-[2rem] flex items-start gap-6 animate-in slide-in-from-bottom-4 duration-500">
                <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-indigo-200">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-indigo-400 mb-1 flex items-center gap-2">Recomendación Estratégica <span className="bg-white px-1.5 py-0.5 rounded text-[8px] border border-indigo-100">AI AGENT</span></h4>
                  <p className="text-sm font-bold leading-relaxed text-indigo-900 italic">"{aiAnalysis}"</p>
                </div>
              </div>
            )}

            {/* Key KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl"><DollarSign className="w-5 h-5"/></div>
                  <TrendingUp className="w-4 h-4 text-emerald-500" />
                </div>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Ingreso Real Acumulado</p>
                <p className="text-2xl font-black text-gray-900 mt-1">{formatMoney(totalRevenue)}</p>
              </div>
              <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl"><Download className="w-5 h-5"/></div>
                  <span className="text-[8px] font-bold text-gray-400 uppercase">Per Sale</span>
                </div>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Ticket Promedio</p>
                <p className="text-2xl font-black text-gray-900 mt-1">{formatMoney(avgTicket)}</p>
              </div>
              <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm border-b-4 border-b-indigo-600">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl"><Briefcase className="w-5 h-5"/></div>
                  <ChevronDown className="w-4 h-4 text-gray-300" />
                </div>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Segmento Líder</p>
                <p className="text-lg font-black text-indigo-900 mt-1 uppercase truncate">{topSegment.label}</p>
              </div>
              <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-gray-900 text-white rounded-2xl"><Package className="w-5 h-5"/></div>
                  <span className="text-[8px] font-bold text-indigo-500 uppercase">Conversion</span>
                </div>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Registros de Venta</p>
                <p className="text-2xl font-black text-gray-900 mt-1">{sales.length} <span className="text-[10px] text-gray-400">items</span></p>
              </div>
            </div>

            {/* Visual Analytics Chart */}
            <div className="bg-white p-8 rounded-[3rem] border border-gray-100 shadow-2xl overflow-hidden relative">
               <div className="absolute top-0 right-0 p-8 opacity-5">
                  <LineChart className="w-32 h-32" />
               </div>
               <div className="flex justify-between items-center mb-10 relative z-10">
                  <div>
                    <h3 className="text-2xl font-black text-gray-900 uppercase tracking-tighter">Tendencias del Negocio</h3>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                       <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                       Análisis por {reportType === 'unit' ? 'Unidad de Negocio' : reportType === 'advisor' ? 'Asesor Comercial' : 'Granularidad Temporal'}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-indigo-600 bg-indigo-50 px-6 py-2.5 rounded-full border border-indigo-100 font-black text-[9px] uppercase">
                    {timeScale === 'yearly' ? <LineChart className="w-4 h-4" /> : <BarChart3 className="w-4 h-4" />}
                    Visualización {timeScale === 'yearly' ? 'Analítica' : 'Barras'}
                  </div>
               </div>
               
               <div className="px-2">
                  {timeScale === 'yearly' ? renderLineChart() : renderBarChart()}
               </div>
            </div>
          </div>
        )}

        {activeTab === 'transactions' && (
          <div className="p-4 md:p-8 space-y-6">
            <div className="bg-white p-6 border border-gray-200 rounded-[2rem] flex flex-wrap justify-between items-center gap-4">
                <div>
                   <h3 className="font-black text-gray-900 uppercase text-xs tracking-widest">Historial de Transacciones</h3>
                   <p className="text-[10px] text-gray-400 font-medium">Control de anticipos y liquidaciones pendientes</p>
                </div>
                <button onClick={onDirectSaleClick} className="flex items-center gap-2 bg-gray-900 hover:bg-black text-white px-6 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl active:scale-95 transition-all">
                  <PlusCircle className="w-4 h-4" /> Venta de Mostrador
                </button>
            </div>
            <div className="bg-white rounded-[2rem] border border-gray-200 overflow-hidden shadow-sm">
                <table className="w-full text-sm text-left">
                    <thead className="text-[10px] text-gray-500 uppercase bg-gray-50 border-b font-black">
                        <tr>
                            <th className="px-6 py-5">Fecha</th>
                            <th className="px-6 py-5">Folio</th>
                            <th className="px-6 py-5">Cliente</th>
                            <th className="px-6 py-5">Unidad</th>
                            <th className="px-6 py-5">Asesor</th>
                            <th className="px-6 py-5 text-right bg-emerald-50/50">Ingreso</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {sales.map(sale => (
                            <tr key={sale.id} className="hover:bg-indigo-50/30 transition-colors">
                                <td className="px-6 py-5 text-gray-500 text-xs font-mono">{sale.saleDate}</td>
                                <td className="px-6 py-5"><span className="bg-gray-100 px-2 py-1 rounded font-mono text-[10px] font-black border border-gray-200">{sale.folio}</span></td>
                                <td className="px-6 py-5 font-black text-gray-800 uppercase text-xs">{sale.clientName}</td>
                                <td className="px-6 py-5"><span className="bg-blue-50 text-blue-700 px-2.5 py-1 rounded-lg text-[9px] font-black uppercase border border-blue-100">{sale.businessUnit}</span></td>
                                <td className="px-6 py-5 text-gray-600 font-bold text-[10px] uppercase tracking-tighter">{sale.advisor}</td>
                                <td className="px-6 py-5 text-right font-black text-emerald-700 bg-emerald-50/20 font-mono text-xs">{formatMoney(sale.totalAdvance)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
          </div>
        )}

        {activeTab === 'lambritech' && (
          <div className="flex flex-col h-full bg-emerald-50/5 p-4 md:p-8 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="p-8 bg-white border border-emerald-100 rounded-[2.5rem] shadow-sm flex items-center justify-between">
                    <div><p className="text-[9px] font-black text-emerald-400 uppercase tracking-widest mb-1">Venta Productos</p><p className="text-3xl font-black text-emerald-900">{formatMoney(lambritechDetails.totalMat)}</p></div>
                    <Box className="w-10 h-10 text-emerald-100" />
                </div>
                <div className="p-8 bg-white border border-blue-100 rounded-[2.5rem] shadow-sm flex items-center justify-between">
                    <div><p className="text-[9px] font-black text-blue-400 uppercase tracking-widest mb-1">Venta Instalación</p><p className="text-3xl font-black text-blue-900">{formatMoney(lambritechDetails.totalInst)}</p></div>
                    <Drill className="w-10 h-10 text-blue-100" />
                </div>
                <div className="p-8 bg-white border border-gray-200 rounded-[2.5rem] shadow-sm flex items-center justify-between">
                    <div><p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Total Lambritech</p><p className="text-3xl font-black text-gray-900">{formatMoney(lambritechDetails.totalMat + lambritechDetails.totalInst)}</p></div>
                    <TrendingUp className="w-10 h-10 text-gray-100" />
                </div>
                <div className="p-8 bg-white border border-orange-100 rounded-[2.5rem] shadow-sm flex items-center justify-between">
                    <div><p className="text-[9px] font-black text-orange-400 uppercase tracking-widest mb-1">Paneles Vendidos</p><p className="text-3xl font-black text-orange-900">{lambritechDetails.totalPieces} <span className="text-xs">pzs</span></p></div>
                    <Package className="w-10 h-10 text-orange-100" />
                </div>
            </div>

            <div className="bg-white rounded-[2.5rem] border border-emerald-200 overflow-hidden shadow-2xl">
                <table className="w-full text-sm text-left border-collapse">
                    <thead className="text-[10px] text-emerald-800 uppercase bg-emerald-50 border-b-2 border-emerald-100 sticky top-0 font-black">
                        <tr>
                            <th className="px-8 py-5">Fecha</th>
                            <th className="px-8 py-5">Folio</th>
                            <th className="px-8 py-5">Cliente</th>
                            <th className="px-8 py-5">Producto</th>
                            <th className="px-8 py-5 text-center">Qty</th>
                            <th className="px-8 py-5 text-right">Unitario</th>
                            <th className="px-8 py-5 text-right bg-emerald-100/30">Subtotal</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-emerald-50">
                        {lambritechDetails.lines.map((line, idx) => (
                            <tr key={idx} className="hover:bg-emerald-50/50 transition-colors">
                                <td className="px-8 py-5 text-gray-400 text-xs font-mono">{line.date}</td>
                                <td className="px-8 py-5"><span className="bg-emerald-900 text-white px-2.5 py-1 rounded font-mono text-[10px] font-black shadow-sm">{line.folio}</span></td>
                                <td className="px-8 py-5 font-black text-emerald-900 uppercase text-xs">{line.client}</td>
                                <td className="px-8 py-5 font-bold text-gray-700 uppercase text-[10px] italic">{line.product}</td>
                                <td className="px-8 py-5 text-center"><span className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full font-black text-[10px]">{line.qty}</span></td>
                                <td className="px-8 py-5 text-right font-mono text-gray-400 text-xs">{formatMoney(line.price)}</td>
                                <td className="px-8 py-5 text-right font-black text-emerald-700 font-mono text-xs bg-emerald-50/10">{formatMoney(line.subtotal)}</td>
                            </tr>
                        ))}
                        {lambritechDetails.lines.length === 0 && (
                            <tr><td colSpan={7} className="py-24 text-center text-gray-300 uppercase font-black text-xs tracking-widest italic opacity-40">No se detectan ventas de Lambritech en el historial</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
