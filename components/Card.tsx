import React from 'react';
import { Task } from '../types';
import { Paperclip, User, DollarSign, AlertCircle } from 'lucide-react';

interface CardProps {
  task: Task;
  onDragStart: (e: React.DragEvent, taskId: string) => void;
  onClick: () => void;
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(amount);
};

export const Card: React.FC<CardProps> = ({ task, onDragStart, onClick }) => {
  // Check if the task is in a "closed/delivery" state by checking if it has a remaining balance recorded
  const isSaleClosed = task.remainingBalance !== undefined;

  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, task.id)}
      onClick={onClick}
      className="bg-white p-3.5 rounded-lg shadow-sm border border-gray-200 cursor-grab active:cursor-grabbing hover:shadow-md hover:border-blue-300 transition-all duration-200 group relative overflow-hidden"
    >
      {/* Header: AI Indicator & Attachments */}
      <div className="flex justify-between items-start mb-1">
        <div className="flex gap-1">
          {task.quotationFile && (
             <Paperclip className="w-3.5 h-3.5 text-gray-400" />
          )}
        </div>
        {task.lastAiInsight && (
            <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" title="Tiene insights de IA" />
        )}
      </div>
      
      {/* Client Name (Company) */}
      <h4 className="font-bold text-gray-800 text-sm mb-1 leading-snug group-hover:text-blue-700 transition-colors line-clamp-2">
        {task.company}
      </h4>
      
      {/* Product or Business Unit */}
      {isSaleClosed && task.businessUnit ? (
        <div className="mb-3">
          <span className="inline-block bg-blue-50 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded border border-blue-100 uppercase tracking-tight">
            {task.businessUnit}
          </span>
        </div>
      ) : (
        <p className="text-xs text-gray-500 mb-3 line-clamp-2 font-medium">
          {task.product}
        </p>
      )}
      
      {/* Footer: Advisor & Money */}
      <div className="flex items-center justify-between pt-2 border-t border-gray-100 mt-2">
        <div className="flex items-center gap-1.5 bg-gray-50 px-2 py-1 rounded-md border border-gray-100">
          <User className="w-3 h-3 text-gray-400" />
          <span className="text-[11px] font-bold text-gray-600 uppercase">
            {task.advisor}
          </span>
        </div>
        
        {isSaleClosed ? (
           <div className="text-right">
             <span className="text-[9px] text-red-400 font-bold uppercase block leading-none mb-0.5">Adeudo</span>
             <div className="text-sm font-bold text-red-600 tabular-nums tracking-tight flex items-center justify-end gap-0.5">
                {formatCurrency(task.remainingBalance || 0)}
             </div>
           </div>
        ) : (
          <div className="text-sm font-bold text-slate-700 tabular-nums tracking-tight">
            {formatCurrency(task.amount)}
          </div>
        )}
      </div>
    </div>
  );
};