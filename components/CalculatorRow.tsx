
import React from 'react';
import { CargoItem } from '../types';

interface CalculatorRowProps {
  item: CargoItem;
  index: number;
  updateItem: (id: string, field: keyof CargoItem, value: any) => void;
  removeItem: (id: string) => void;
}

export const CalculatorRow: React.FC<CalculatorRowProps> = ({ item, index, updateItem, removeItem }) => {
  const rowVolumeM3 = (item.length * item.width * item.height * item.quantity) / 1000000;

  return (
    <div className="group flex flex-col bg-white p-3 rounded-xl border border-slate-200 hover:border-blue-400 transition-all shadow-sm mb-2">
      {/* 第一行：输入组 (长/宽/高/数量) */}
      <div className="grid grid-cols-4 gap-1.5 w-full mb-2">
        <div className="relative">
          <label className="block text-[10px] font-bold text-slate-400 mb-0.5 truncate text-center">长(cm)</label>
          <input
            type="number"
            min="0"
            placeholder="0"
            value={item.length || ''}
            onChange={(e) => updateItem(item.id, 'length', parseFloat(e.target.value) || 0)}
            className="w-full px-1.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all font-mono text-xs text-center"
          />
        </div>
        <div className="relative">
          <label className="block text-[10px] font-bold text-slate-400 mb-0.5 truncate text-center">宽(cm)</label>
          <input
            type="number"
            min="0"
            placeholder="0"
            value={item.width || ''}
            onChange={(e) => updateItem(item.id, 'width', parseFloat(e.target.value) || 0)}
            className="w-full px-1.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all font-mono text-xs text-center"
          />
        </div>
        <div className="relative">
          <label className="block text-[10px] font-bold text-slate-400 mb-0.5 truncate text-center">高(cm)</label>
          <input
            type="number"
            min="0"
            placeholder="0"
            value={item.height || ''}
            onChange={(e) => updateItem(item.id, 'height', parseFloat(e.target.value) || 0)}
            className="w-full px-1.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all font-mono text-xs text-center"
          />
        </div>
        <div className="relative">
          <label className="block text-[10px] font-bold text-blue-400 mb-0.5 truncate text-center">数量</label>
          <input
            type="number"
            min="1"
            placeholder="1"
            value={item.quantity || ''}
            onChange={(e) => updateItem(item.id, 'quantity', parseInt(e.target.value) || 0)}
            className="w-full px-1.5 py-1.5 bg-blue-50/50 border border-blue-100 rounded-lg focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all font-mono text-xs font-bold text-blue-700 text-center"
          />
        </div>
      </div>

      {/* 第二行：单行结果与删除操作 */}
      <div className="flex items-center justify-between pt-2 border-t border-slate-50">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold text-slate-300">#{index + 1}</span>
          <div className="h-3 w-px bg-slate-200"></div>
          <div className="flex items-baseline gap-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase">体积:</span>
            <span className="text-sm font-mono font-bold text-slate-600">{rowVolumeM3.toFixed(4)}</span>
            <span className="text-[9px] text-slate-400 font-medium">立方米</span>
          </div>
        </div>
        <button
          onClick={() => removeItem(item.id)}
          className="p-1.5 text-slate-300 hover:text-red-500 active:bg-red-50 rounded-lg transition-all"
          title="删除"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
    </div>
  );
};
