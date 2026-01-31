import React, { useMemo } from 'react';
import { ColumnType, Task, Stage } from '../types';
import { Card } from './Card';

interface ColumnProps {
  column: ColumnType;
  tasks: Task[];
  onDragStart: (e: React.DragEvent, taskId: string) => void;
  onDrop: (e: React.DragEvent, stageId: any) => void;
  onDragOver: (e: React.DragEvent) => void;
  onCardClick: (task: Task) => void;
}

export const Column: React.FC<ColumnProps> = ({ column, tasks, onDragStart, onDrop, onDragOver, onCardClick }) => {
  // Check if this is a "closed/delivery" column
  const isDebtColumn = [Stage.CERRADOS, Stage.ENTREGA_MES, Stage.ENTREGA_SEMANA].includes(column.id);

  const totalValue = useMemo(() => {
    return tasks.reduce((sum, t) => {
      if (isDebtColumn) {
        // Sum remaining balance (debt)
        return sum + (t.remainingBalance || 0);
      }
      // Sum potential amount
      return sum + t.amount;
    }, 0);
  }, [tasks, isDebtColumn]);

  return (
    <div
      className="flex-shrink-0 w-80 h-full max-h-full flex flex-col bg-[#eaeaea] rounded-sm border border-gray-300"
      onDrop={(e) => onDrop(e, column.id)}
      onDragOver={onDragOver}
    >
      <div className={`p-4 border-t-4 ${column.color} bg-white border-b border-gray-200 z-10 sticky top-0`}>
        <div className="flex justify-between items-start mb-1">
          <h3 className="font-bold text-gray-800 text-xs uppercase tracking-widest">{column.title}</h3>
          <span className="bg-gray-100 text-gray-600 text-[10px] font-bold px-2 py-0.5 rounded-full border border-gray-200">
            {tasks.length}
          </span>
        </div>
        <div className={`text-[10px] font-mono font-medium ${isDebtColumn ? 'text-red-700' : 'text-gray-500'}`}>
          {isDebtColumn ? 'ADEUDO TOTAL:' : 'VALOR TOTAL:'} ${totalValue.toLocaleString()}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-3 min-h-0 custom-scrollbar bg-[#f4f4f5]">
        {tasks.map((task) => (
          <Card
            key={task.id}
            task={task}
            onDragStart={onDragStart}
            onClick={() => onCardClick(task)}
          />
        ))}
        {tasks.length === 0 && (
          <div className="h-24 border border-dashed border-gray-300 rounded flex items-center justify-center text-gray-400 text-xs uppercase tracking-wide">
            Vacío
          </div>
        )}
      </div>
    </div>
  );
};