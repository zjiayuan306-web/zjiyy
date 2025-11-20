import React, { useState } from 'react';
import { ExtractionForm } from './components/ExtractionForm';
import { ResultsTable } from './components/ResultsTable';
import { extractMetricsFromText } from './services/geminiService';
import { MetricsData } from './types';

const App: React.FC = () => {
  const [extractedData, setExtractedData] = useState<MetricsData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleExtract = async (text: string) => {
    setIsLoading(true);
    setError(null);
    setExtractedData(null);

    try {
      const data = await extractMetricsFromText(text);
      setExtractedData(data);
    } catch (err) {
      setError("无法提取数据，请确保粘贴的内容包含相关指标信息，并重试。");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-indigo-100 selection:text-indigo-900 relative overflow-hidden">
      {/* 多彩背景元素 - 保持背景白色，添加柔和光晕 */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-200/40 rounded-full blur-[120px] opacity-60 mix-blend-multiply animate-blob"></div>
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-200/40 rounded-full blur-[120px] opacity-60 mix-blend-multiply animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-[-20%] left-[20%] w-[60%] h-[50%] bg-pink-200/30 rounded-full blur-[120px] opacity-50 mix-blend-multiply animate-blob animation-delay-4000"></div>
      </div>

      <div className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-3 py-1 rounded-full bg-slate-50 border border-slate-200 shadow-sm">
             <span className="text-xs font-semibold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 tracking-wide uppercase">
               智能视觉识别 V2.0
             </span>
          </div>
          <h1 className="text-5xl font-bold text-slate-900 sm:text-6xl sm:tracking-tight lg:text-7xl mb-6">
            <span className="block text-slate-900">
              微信小店数据
            </span>
            <span className="block mt-2 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600">
              提取器
            </span>
          </h1>
          <p className="mt-6 max-w-xl mx-auto text-xl text-slate-500 font-light">
            专为 <span className="font-medium text-slate-700">燕知洲文化传媒</span> 定制，一键解析16项关键运营指标。
          </p>
        </div>

        <ExtractionForm onExtract={handleExtract} isLoading={isLoading} />

        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-10 rounded-r-lg shadow-sm backdrop-blur-sm">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-red-700 font-medium">{error}</p>
              </div>
            </div>
          </div>
        )}

        <ResultsTable data={extractedData} />

        <div className="mt-32 border-t border-slate-200/60 pt-16 pb-10 relative">
          <div className="flex flex-col items-center justify-center">
            
            {/* 公司标识 */}
            <div className="mb-8 text-center">
               <span className="text-[10px] font-semibold text-slate-400 tracking-[0.3em] uppercase block mb-2">Designed For</span>
               <h3 className="text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-slate-800 via-slate-700 to-slate-900 tracking-tight">
                 燕知洲文化传媒
               </h3>
            </div>

            {/* 分割线 */}
            <div className="w-16 h-1 rounded-full bg-gradient-to-r from-blue-200 via-purple-200 to-pink-200 mb-8 opacity-80"></div>

            {/* 制作人标识 */}
            <div className="text-center group cursor-default">
              <div className="flex items-center justify-center space-x-2 mb-1">
                 <span className="text-[10px] text-slate-400 font-medium tracking-widest uppercase">
                   Technical Support
                 </span>
              </div>
              <div className="flex items-baseline justify-center space-x-2">
                <span className="text-sm text-slate-500">制作人</span>
                <h4 className="text-xl font-bold text-slate-800 group-hover:text-indigo-600 transition-colors duration-300">
                  张家园
                </h4>
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;