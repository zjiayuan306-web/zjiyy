import React, { useState } from 'react';

interface ExtractionFormProps {
  onExtract: (text: string) => void;
  isLoading: boolean;
}

export const ExtractionForm: React.FC<ExtractionFormProps> = ({ onExtract, isLoading }) => {
  const [inputText, setInputText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputText.trim()) {
      onExtract(inputText);
    }
  };

  return (
    <div className="relative mb-12 max-w-4xl mx-auto">
      <div className="relative bg-white/80 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-2xl p-8 overflow-hidden ring-1 ring-slate-900/5">
        <div className="flex items-center mb-6">
          <div className="w-1.5 h-5 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full mr-3"></div>
          <h2 className="text-lg font-semibold text-slate-800">数据录入终端</h2>
        </div>
        
        <p className="text-slate-500 text-sm mb-5">
          请将网页上的所有文字内容 <span className="text-slate-700 font-mono bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded mx-1 text-xs font-medium">Ctrl+A</span> 复制并粘贴到下方。
        </p>
        
        <form onSubmit={handleSubmit}>
          <div className="relative group">
             <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-200 to-purple-200 rounded-xl opacity-30 group-hover:opacity-70 transition duration-500 blur"></div>
            <textarea
              className="relative block w-full h-64 p-5 bg-slate-50/50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500/20 focus:border-purple-400 transition-all resize-none text-sm font-mono text-slate-800 placeholder-slate-400 shadow-inner scrollbar-thin scrollbar-thumb-slate-300 scrollbar-track-transparent outline-none"
              placeholder="//  等待数据输入..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              disabled={isLoading}
            />
          </div>

          <div className="mt-8 flex justify-end space-x-4">
            <button
              type="button"
              onClick={() => setInputText('')}
              className="px-6 py-2.5 text-sm font-medium text-slate-500 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 hover:text-slate-800 hover:border-slate-300 transition-all disabled:opacity-50 shadow-sm"
              disabled={isLoading || !inputText}
            >
              清空
            </button>
            <button
              type="submit"
              className="relative px-8 py-2.5 text-sm font-bold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-lg hover:shadow-lg hover:shadow-indigo-500/30 transition-all disabled:opacity-70 disabled:shadow-none flex items-center overflow-hidden active:scale-95 duration-200"
              disabled={isLoading || !inputText.trim()}
            >
              <span className="relative z-10 flex items-center">
                {isLoading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    数据处理中...
                  </>
                ) : (
                  <>
                    开始提取数据
                    <svg className="ml-2 -mr-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                  </>
                )}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};