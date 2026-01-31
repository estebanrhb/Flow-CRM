
import React, { useState } from 'react';
import { Column } from './Column';
import { CardModal } from './CardModal';
import { SaleModal } from './SaleModal'; 
import { SaleSummaryModal } from './SaleSummaryModal';
import { COLUMNS } from '../constants';
import { Task, Stage, Client, Order, SaleRecord, InventoryItem, Priority } from '../types';
import { Plus, ShoppingBag } from 'lucide-react';

interface BoardProps {
  tasks: Task[];
  clients: Client[];
  orders: Order[];
  sales: SaleRecord[];
  inventory: InventoryItem[];
  onTaskMove: (taskId: string, newStage: Stage) => void;
  onTaskAdd: (task: Task) => void;
  onTaskUpdate: (task: Task) => void;
  onTaskDelete: (taskId: string) => void;
  onCompleteSale: (sales: SaleRecord[], orders: Order[], inventoryUpdates: InventoryItem[]) => { folio: string, totalDebt: number, unitsSummary: string };
  onUpdateInventory: (item: InventoryItem, mode: 'add' | 'subtract' | 'set') => void;
  onArchiveTask: (id: string) => void;
}

export const Board: React.FC<BoardProps> = ({ 
  tasks, clients, orders, sales, inventory,
  onTaskMove, onTaskAdd, onTaskUpdate, onTaskDelete,
  onCompleteSale, onUpdateInventory, onArchiveTask
}) => {
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const [isCardModalOpen, setIsCardModalOpen] = useState(false);
  const [isSummaryModalOpen, setIsSummaryModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
  const [isSaleModalOpen, setIsSaleModalOpen] = useState(false);
  const [pendingCloseTask, setPendingCloseTask] = useState<{task: Task, targetStage: Stage} | null>(null);

  const handleDragStart = (e: React.DragEvent, taskId: string) => {
    e.dataTransfer.setData('taskId', taskId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const isClosingStage = (stage: Stage) => {
    return [Stage.CERRADOS, Stage.ENTREGA_MES, Stage.ENTREGA_SEMANA].includes(stage);
  };

  const isEarlyStage = (stage: Stage) => {
    return [Stage.PROSPECTOS, Stage.COTIZADOS, Stage.EN_LA_MIRA].includes(stage);
  };

  const handleDrop = (e: React.DragEvent, targetStage: Stage) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('taskId');
    const task = tasks.find(t => t.id === taskId);
    
    if (task) {
      if (isEarlyStage(task.stage) && isClosingStage(targetStage)) {
        setPendingCloseTask({ task, targetStage });
        setIsSaleModalOpen(true);
      } else {
        onTaskMove(taskId, targetStage);
      }
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const openNewTaskModal = () => {
    setActiveTask(null);
    setModalMode('create');
    setIsCardModalOpen(true);
  };

  const handleCardClick = (task: Task) => {
    setActiveTask(task);
    if (isClosingStage(task.stage)) {
      setIsSummaryModalOpen(true);
    } else {
      setModalMode('edit');
      setIsCardModalOpen(true);
    }
  };

  const handleDirectSale = () => {
    const newId = Date.now().toString();
    const placeholderTask: Task = {
      id: newId,
      title: 'Venta Directa', 
      company: '', 
      product: 'Venta Nueva',
      advisor: '', 
      amount: 0,
      stage: Stage.CERRADOS, 
      priority: Priority.MEDIUM,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    setPendingCloseTask({ task: placeholderTask, targetStage: Stage.CERRADOS });
    setIsSaleModalOpen(true);
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex justify-between items-end mb-4 px-1 border-b border-gray-200 pb-4">
        <div className="flex items-center gap-4">
            <h2 className="text-2xl font-bold text-gray-900 mr-4 tracking-tight">RESUMEN OPERATIVO</h2>
            <div className="flex flex-col">
                <span className="text-[10px] uppercase font-bold text-gray-500 tracking-wider mb-1">Etapa Ventas</span>
                <button 
                  onClick={openNewTaskModal}
                  className="flex items-center gap-2 bg-gray-900 hover:bg-black text-white px-4 py-2 rounded-sm font-bold uppercase text-xs shadow-sm transition-all active:scale-95 tracking-wide"
                >
                  <Plus className="w-3 h-3" />
                  Prospecto
                </button>
            </div>
        </div>
        
        <div className="flex flex-col items-end">
            <span className="text-[10px] uppercase font-bold text-gray-500 tracking-wider mb-1">Etapa Ejecución</span>
            <button 
              onClick={handleDirectSale}
              className="flex items-center gap-2 bg-gray-900 hover:bg-black text-white px-4 py-2 rounded-sm font-bold uppercase text-xs shadow-sm transition-all active:scale-95 tracking-wide"
            >
              <ShoppingBag className="w-3 h-3 text-white" />
              Nueva Venta
            </button>
        </div>
      </div>

      <div className="flex-1 flex gap-6 overflow-x-auto pb-4 no-scrollbar items-start h-full">
        {COLUMNS.map((col, index) => (
          <React.Fragment key={col.id}>
             <Column
                column={col}
                tasks={tasks.filter(t => t.stage === col.id)}
                onDragStart={handleDragStart}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onCardClick={handleCardClick}
             />
             {index === 2 && (
                 <div className="h-[80%] w-px bg-gray-300 mx-2 self-center border-dashed border-l border-gray-300 opacity-50"></div>
             )}
          </React.Fragment>
        ))}
      </div>

      {isCardModalOpen && (
        <CardModal
          mode={modalMode}
          task={activeTask}
          clients={clients}
          onClose={() => setIsCardModalOpen(false)}
          onSave={(task) => {
            if (modalMode === 'create') onTaskAdd(task);
            else onTaskUpdate(task);
            setIsCardModalOpen(false);
          }}
          onDelete={(id) => {
            onTaskDelete(id);
            setIsCardModalOpen(false);
          }}
          onArchive={onArchiveTask}
        />
      )}

      {isSummaryModalOpen && activeTask && (
        <SaleSummaryModal
          task={activeTask}
          orders={orders}
          sales={sales}
          onClose={() => setIsSummaryModalOpen(false)}
        />
      )}

      {isSaleModalOpen && pendingCloseTask && (
        <SaleModal
          task={pendingCloseTask.task}
          inventory={inventory}
          clients={clients}
          onClose={() => {
            setIsSaleModalOpen(false);
            setPendingCloseTask(null);
          }}
          onComplete={(salesArr, ordersArr, invUpdates) => {
             const { folio, totalDebt, unitsSummary } = onCompleteSale(salesArr, ordersArr, invUpdates);
             
             const finalClientName = salesArr[0]?.clientName || pendingCloseTask.task.company;
             
             const finalTask: Task = {
                ...pendingCloseTask.task,
                company: finalClientName,
                advisor: salesArr[0]?.advisor || pendingCloseTask.task.advisor,
                remainingBalance: totalDebt,
                businessUnit: unitsSummary,
                stage: pendingCloseTask.targetStage,
                folio: folio,
                archived: false
             };

             const existingTaskIndex = tasks.findIndex(t => t.id === finalTask.id);
             if (existingTaskIndex >= 0) {
                 onTaskUpdate(finalTask);
             } else {
                 onTaskAdd(finalTask);
             }
             
             setIsSaleModalOpen(false);
             setPendingCloseTask(null);
          }}
        />
      )}
    </div>
  );
};
