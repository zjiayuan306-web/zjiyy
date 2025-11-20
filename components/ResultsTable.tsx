import React, { useState } from 'react';
import { MetricsData } from '../types';
import { METRIC_CONFIGS } from '../constants';

interface ResultsTableProps {
  data: MetricsData | null;
}

export const ResultsTable: React.FC<ResultsTableProps> = ({ data }) => {
  const [copyFeedback, setCopyFeedback] = useState<string | null>(null);

  if (!data) return null;

  // 复制适合粘贴到 Excel 的数据 (Tab 分隔)
  const handleCopyForExcel = () => {
    const values = METRIC_CONFIGS.map((config) => data[config.key] || 'N/A').join('\t');
    navigator.clipboard.writeText(values).then(() => {
      setCopyFeedback('已复制表格行 (Excel)');
      setTimeout(() => setCopyFeedback(null), 2500);
    });
  };

  // 复制适合微信转发的文本报告
  const handleCopyForChat = () => {
    const text = METRIC_CONFIGS.map((config) => `${config.label}: ${data[config.key] || 'N/A'}`).join('\n');
    navigator.clipboard.writeText(text).then(() => {
      setCopyFeedback('已复制文字报告 (Chat)');
      setTimeout(() => setCopyFeedback(null), 2500);
    });
  };

  // 下载 CSV 文件
  const handleDownloadCsv = () => {
    const headers = METRIC_CONFIGS.map(c => c.label).join(',');
    const values = METRIC_CONFIGS.map(c => `"${data[c.key] || 'N/A'}"`).join(',');
    // 添加 BOM 以解决 Excel 中文乱码问题
    const csvContent = `\uFEFF${headers}\n${values}`; 
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const dateStr = new Date().toISOString().split('T')[0];
    link.setAttribute('download', `微信小店数据_${dateStr}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="relative max-w-full overflow-hidden rounded-2xl shadow-2xl border border-slate-200 bg-white mt-8">
      
      <div className="flex justify-between items-center p-6 border-b border-slate-100 bg-white">
        <div className="flex items-center">
           <h2 className="text-lg font-semibold text-slate-900">数据矩阵</h2>
        </div>
        
        <div className="flex items-center">
          {copyFeedback && (
              <span className="text-xs text-emerald-600 font-medium animate-fade-in">
                {copyFeedback}
              </span>
            )}
        </div>
      </div>
      
      <div className="overflow-x-auto pb-2 custom-scrollbar">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              {METRIC_CONFIGS.map((config) => (
                <th
                  key={config.key}
                  scope="col"
                  className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider whitespace-nowrap min-w-[140px]"
                >
                  {config.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-slate-100">
            <tr className="hover:bg-slate-50 transition-colors duration-150">
              {METRIC_CONFIGS.map((config) => (
                <td
                  key={config.key}
                  className="px-6 py-5 whitespace-nowrap text-sm font-medium text-slate-900"
                >
                  {data[config.key] === 'N/A' ? (
                    <span className="text-slate-300 font-normal">N/A</span>
                  ) : (
                    <span>{data[config.key]}</span>
                  )}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      
      {/* 底部操作按钮区 */}
      <div className="bg-slate-50 px-6 py-5 flex flex-wrap gap-3 justify-end border-t border-slate-100 items-center">
        <div className="mr-auto hidden sm:block text-xs text-slate-400 font-medium">
            选择导出格式
        </div>
        
        <button
            onClick={handleCopyForChat}
            className="flex-1 sm:flex-none justify-center inline-flex items-center px-4 py-2 border border-slate-300 shadow-sm text-xs font-medium rounded-lg text-slate-700 bg-white hover:bg-slate-50 focus:outline-none transition-colors"
        >
            <svg className="mr-2 h-3.5 w-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
            复制文本
        </button>

        <button
            onClick={handleDownloadCsv}
            className="flex-1 sm:flex-none justify-center inline-flex items-center px-4 py-2 border border-slate-300 shadow-sm text-xs font-medium rounded-lg text-slate-700 bg-white hover:bg-slate-50 focus:outline-none transition-colors"
        >
            <svg className="mr-2 h-3.5 w-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
            下载 CSV
        </button>

        <button
            onClick={handleCopyForExcel}
            className="flex-1 sm:flex-none justify-center inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-xs font-bold rounded-lg text-white bg-slate-900 hover:bg-slate-800 focus:outline-none hover:shadow-md transition-all"
        >
            <svg className="mr-2 h-3.5 w-3.5 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M9 7h12M9 7H8m6-3v4h4" /></svg>
            复制表格
        </button>
      </div>
    </div>
  );
};