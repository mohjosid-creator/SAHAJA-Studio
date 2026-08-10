import React, { useState } from 'react';
import {
  Code2,
  Terminal,
  Copy,
  CheckCircle2,
  Download,
  FileCode,
  Server,
  Video,
  Clock,
  Share2
} from 'lucide-react';
import { PYTHON_CODE_TEMPLATES } from '../data/pythonCodeTemplates';

export const ProductionCodeExport: React.FC = () => {
  const [activeCodeTab, setActiveCodeTab] = useState<keyof typeof PYTHON_CODE_TEMPLATES>('fastapi_app');
  const [copied, setCopied] = useState(false);

  const codeFiles = [
    { key: 'fastapi_app', label: 'a. main.py (FastAPI Server)', icon: Server, filename: 'main.py' },
    { key: 'ai_clipper', label: 'b. ai_clipper.py (Highlights Finder)', icon: Code2, filename: 'ai_clipper.py' },
    { key: 'video_editor', label: 'c. video_editor.py (MoviePy / FFmpeg)', icon: Video, filename: 'video_editor.py' },
    { key: 'scheduler_engine', label: 'd. scheduler_engine.py (Celery + APScheduler)', icon: Clock, filename: 'scheduler_engine.py' },
    { key: 'social_uploaders', label: 'e. uploaders.py (YouTube, Meta, TikTok APIs)', icon: Share2, filename: 'uploaders.py' },
  ];

  const handleCopy = () => {
    navigator.clipboard.writeText(PYTHON_CODE_TEMPLATES[activeCodeTab]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const currentFile = codeFiles.find(f => f.key === activeCodeTab);
    const blob = new Blob([PYTHON_CODE_TEMPLATES[activeCodeTab]], { type: 'text/x-python' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = currentFile ? currentFile.filename : 'script.py';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Code2 className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            <span>Production-Ready Python Backend Source Code</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            FastAPI, Celery Workers, MoviePy & FFmpeg Video Automation, and Social API Uploaders
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleDownload}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-mono text-xs font-semibold flex items-center gap-2 transition"
          >
            <Download className="w-4 h-4" />
            <span>Download .py File</span>
          </button>
          <button
            onClick={handleCopy}
            className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-mono text-xs font-bold shadow-md shadow-indigo-600/30 flex items-center gap-2 transition"
          >
            {copied ? <CheckCircle2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied to Clipboard' : 'Copy Source Code'}</span>
          </button>
        </div>
      </div>

      {/* Code Navigation Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-200 dark:border-slate-800">
        {codeFiles.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.key}
              onClick={() => setActiveCodeTab(item.key as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-bold whitespace-nowrap transition ${
                activeCodeTab === item.key
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Code Viewer Container */}
      <div className="bg-slate-950 text-slate-100 rounded-2xl border border-slate-800 p-6 shadow-2xl space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800 font-mono text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <FileCode className="w-4 h-4 text-emerald-400" />
            <span className="text-white font-bold">{codeFiles.find(f => f.key === activeCodeTab)?.filename}</span>
          </div>
          <span>Python 3.11 • Async FastAPI • Celery • MoviePy</span>
        </div>

        <pre className="p-4 rounded-xl bg-slate-900 font-mono text-xs text-indigo-200 overflow-x-auto border border-slate-800/80 leading-relaxed max-h-[600px]">
          {PYTHON_CODE_TEMPLATES[activeCodeTab]}
        </pre>
      </div>

    </div>
  );
};
