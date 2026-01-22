
import React, { useState, useMemo } from 'react';
import { CalculatorRow } from './components/CalculatorRow';
import { CargoItem, AIAnalysis } from './types';
import { analyzeCargoLoad } from './services/geminiService';

const App: React.FC = () => {
  const [items, setItems] = useState<CargoItem[]>([
    { id: '1', length: 0, width: 0, height: 0, quantity: 1 }
  ]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<AIAnalysis | null>(null);

  const addItem = () => {
    setItems(prev => [
      ...prev,
      { id: Math.random().toString(36).substr(2, 9), length: 0, width: 0, height: 0, quantity: 1 }
    ]);
  };

  const removeItem = (id: string) => {
    if (items.length > 1) {
      setItems(prev => prev.filter(item => item.id !== id));
    } else {
      setItems([{ id: '1', length: 0, width: 0, height: 0, quantity: 1 }]);
    }
  };

  const updateItem = (id: string, field: keyof CargoItem, value: any) => {
    setItems(prev => prev.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  const clearAll = () => {
    if (confirm('确定要清空所有输入吗？')) {
      setItems([{ id: '1', length: 0, width: 0, height: 0, quantity: 1 }]);
      setAnalysis(null);
    }
  };

  const totalVolume = useMemo(() => {
    return items.reduce((sum, item) => {
      return sum + (item.length * item.width * item.height * item.quantity) / 1000000;
    }, 0);
  }, [items]);

  const totalQuantity = useMemo(() => {
    return items.reduce((sum, item) => sum + item.quantity, 0);
  }, [items]);

  const handleAIAnalysis = async () => {
    if (items.every(i => i.length === 0)) return;
    setIsAnalyzing(true);
    const result = await analyzeCargoLoad(items);
    setAnalysis(result);
    setIsAnalyzing(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-44">
      {/* 顶部导航 - 针对移动端优化 */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white shadow-md">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <div>
              <h1 className="text-base font-bold text-slate-800 leading-tight">体积计算</h1>
              <p className="text-[9px] text-slate-400 font-bold uppercase tracking-tighter">Pro Calculator</p>
            </div>
          </div>

          <div className="flex gap-1.5">
            <button
              onClick={handleAIAnalysis}
              disabled={isAnalyzing}
              className="p-2 bg-indigo-50 text-indigo-700 rounded-lg active:bg-indigo-100 disabled:opacity-50"
              title="AI 分析"
            >
              {isAnalyzing ? (
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              )}
            </button>
            <button
              onClick={clearAll}
              className="px-3 py-2 text-slate-600 bg-slate-100 rounded-lg text-xs font-bold active:bg-slate-200"
            >
              清空
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-xl mx-auto px-3 mt-4">
        {/* 移动端提示卡片 */}
        <div className="mb-4 bg-white p-3 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-400 font-bold uppercase">当前模式</span>
            <span className="text-xs font-semibold text-slate-700">厘米(cm) → 立方米(m³)</span>
          </div>
          <div className="text-right">
            <span className="text-[10px] text-slate-400 font-bold uppercase">项目数</span>
            <p className="text-xs font-bold text-blue-600">{items.length} 行</p>
          </div>
        </div>

        {/* 货物行列表 */}
        <div className="space-y-1">
          {items.map((item, index) => (
            <CalculatorRow
              key={item.id}
              item={item}
              index={index}
              updateItem={updateItem}
              removeItem={removeItem}
            />
          ))}
        </div>

        {/* 添加按钮 - 移动端全宽 */}
        <button
          onClick={addItem}
          className="w-full mt-3 py-3 border-2 border-dashed border-slate-300 rounded-xl text-slate-400 active:text-blue-500 active:border-blue-300 active:bg-blue-50 transition-all flex items-center justify-center gap-2 font-bold text-sm"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
          添加货物
        </button>

        {/* AI 分析结果 - 针对窄屏优化 */}
        {analysis && (
          <div className="mt-6 bg-white border border-indigo-100 rounded-2xl p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <div className="p-1.5 bg-indigo-600 rounded-lg text-white">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1a1 1 0 112 0v1a1 1 0 11-2 0zM13.586 15.586a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM16 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1z" />
                </svg>
              </div>
              <h3 className="text-sm font-bold text-indigo-900">AI 智能分析</h3>
            </div>
            <div className="space-y-3">
              <p className="text-indigo-800 text-xs leading-relaxed">{analysis.summary}</p>
              <div className="bg-indigo-50/50 p-3 rounded-xl border border-indigo-100">
                <p className="text-[9px] font-bold text-indigo-400 uppercase mb-1">建议方案</p>
                <p className="text-indigo-900 font-bold text-sm">{analysis.estimatedContainerType}</p>
              </div>
              <div className="space-y-1.5">
                {analysis.suggestions.map((s, i) => (
                  <div key={i} className="flex gap-2 items-start text-xs text-indigo-700">
                    <span className="mt-1.5 w-1 h-1 rounded-full bg-indigo-300 flex-shrink-0" />
                    {s}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* 底部汇总栏 - 针对手机竖屏优化的浮动布局 */}
      <footer className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 shadow-[0_-10px_25px_rgba(0,0,0,0.08)] px-4 py-4 z-40 pb-safe">
        <div className="max-w-xl mx-auto">
          {/* 数据总览行 */}
          <div className="flex justify-between items-end mb-4 px-1">
            <div className="flex flex-col">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">总件数</span>
              <span className="text-lg font-bold text-slate-700">{totalQuantity.toLocaleString()} <span className="text-[10px]">件</span></span>
            </div>
            <div className="flex flex-col text-right">
              <span className="text-[10px] text-blue-400 font-bold uppercase tracking-wider">总体积 (m³)</span>
              <span className="text-3xl font-black text-blue-600 tabular-nums">{totalVolume.toFixed(4)}</span>
            </div>
          </div>
          
          {/* 操作按钮 - 全宽展示 */}
          <button
            onClick={() => {
              const text = items.map((i, idx) => `第${idx+1}组: ${i.length}x${i.width}x${i.height}cm x ${i.quantity}件`).join('\n') + `\n\n总体积: ${totalVolume.toFixed(4)} 立方米`;
              navigator.clipboard.writeText(text);
              alert('结果已成功复制！');
            }}
            className="w-full py-3.5 bg-slate-900 text-white rounded-xl font-bold text-sm shadow-lg active:scale-[0.98] active:bg-slate-800 transition-all flex items-center justify-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
            </svg>
            复制计算汇总数据
          </button>
        </div>
      </footer>
    </div>
  );
};

export default App;
