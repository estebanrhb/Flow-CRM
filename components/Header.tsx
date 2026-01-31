import React from 'react';
import { Search, Bell } from 'lucide-react';

interface HeaderProps {
  brandColor?: string; // CSS class for text color e.g., 'text-yellow-600'
  brandName?: string;
  brandSubtitle?: string;
}

export const Header: React.FC<HeaderProps> = ({ 
  brandColor = 'text-gray-900', 
  brandName = 'LINEA', 
  brandSubtitle 
}) => {
  return (
    <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-6 shadow-[0_2px_10px_-3px_rgba(0,0,0,0.05)] z-20">
      <div className="flex items-center gap-4 select-none">
        {/* Typographic Logo Construction */}
        <div className={`flex flex-col leading-none tracking-widest font-bold ${brandColor} transition-colors duration-500`}>
          <span className="text-[10px] uppercase mb-[2px]">STUDIO</span>
          <span className="text-xl border-t border-current pt-[2px] block">
            {brandName}
          </span>
        </div>
        
        {brandSubtitle && (
           <div className="h-8 w-px bg-gray-300 mx-2"></div>
        )}

        {brandSubtitle && (
          <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
            {brandSubtitle}
          </span>
        )}
      </div>
      
      <div className="flex items-center gap-6">
        <div className="hidden md:flex relative group">
          <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-gray-600 transition-colors" />
          <input 
            type="text" 
            placeholder="Buscar..." 
            className="pl-10 pr-4 py-1.5 bg-gray-50 border border-transparent rounded text-sm focus:border-gray-300 focus:bg-white outline-none w-64 transition-all placeholder:text-gray-400 font-medium text-gray-700"
          />
        </div>
        <button className="relative p-2 hover:bg-gray-50 rounded-full transition-colors">
          <Bell className="w-5 h-5 text-gray-600" />
          <span className={`absolute top-1.5 right-1.5 w-2 h-2 rounded-full border-2 border-white bg-red-500`}></span>
        </button>
        <div className={`w-8 h-8 rounded flex items-center justify-center text-white text-xs font-bold shadow-sm transition-colors duration-500 bg-gray-900`}>
          SL
        </div>
      </div>
    </header>
  );
};