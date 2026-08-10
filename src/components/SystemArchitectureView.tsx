import React, { useState } from 'react';
import {
  Terminal,
  Database,
  Cpu,
  Layers,
  Code2,
  Copy,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Zap
} from 'lucide-react';
import { ARCHITECTURE_NODES, POSTGRES_SQL_SCHEMA, AI_INTERNAL_PROMPT_TEMPLATE } from '../data/architectureSchema';

export const SystemArchitectureView: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<'flow' | 'schema' | 'prompt'>('flow');
  const [copied, setCopied] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Terminal className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            <span>System Architecture & PostgreSQL Database Schema</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            End-to-End System Workflow, SQLAlchemy DDL Schema, & Internal LLM Prompt Configuration
          </p>
        </div>
      </div>

      {/* Sub Navigation */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
        {[
          { id: 'flow', label: '1. Visual Workflow Architecture', icon: Layers },
          { id: 'schema', label: '2. PostgreSQL DDL Database Schema', icon: Database },
          { id: 'prompt', label: '3. Internal AI Clipper Prompt & JSON Schema', icon: Sparkles },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveSubTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition ${
                activeSubTab === tab.id
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Visual Workflow Architecture */}
      {activeSubTab === 'flow' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-6 shadow-xs">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Zap className="w-4 h-4 text-indigo-500" />
              <span>Ingestion → AI Clipper → Queue → Scheduler → Multi-Account Posting</span>
            </h2>

            {/* Diagram Flow Nodes */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {ARCHITECTURE_NODES.map((node, index) => (
                <div key={node.id} className="relative group">
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-2 h-full flex flex-col justify-between hover:border-indigo-500 transition-colors">
                    <div>
                      <div className="flex items-center justify-between text-[11px] font-mono font-bold text-indigo-600 dark:text-indigo-400 mb-1">
                        <span>{node.label}</span>
                        <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                      </div>
                      <p className="text-xs font-semibold text-slate-900 dark:text-white mb-2">{node.description}</p>
                    </div>

                    <div className="pt-2 border-t border-slate-200 dark:border-slate-700/80">
                      <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 block">
                        Tech Stack:
                      </span>
                      <span className="text-[11px] font-mono font-bold text-purple-600 dark:text-purple-400">
                        {node.tech}
                      </span>
                    </div>
                  </div>

                  {index < ARCHITECTURE_NODES.length - 1 && (
                    <div className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 p-1 rounded-full bg-indigo-600 text-white shadow-md">
                      <ArrowRight className="w-3 h-3" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: PostgreSQL DDL Schema */}
      {activeSubTab === 'schema' && (
        <div className="bg-slate-950 text-slate-100 rounded-2xl border border-slate-800 p-6 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Database className="w-5 h-5 text-indigo-400" />
              <h3 className="font-bold text-sm text-white font-mono">PostgreSQL DDL & Index Schemas</h3>
            </div>

            <button
              onClick={() => handleCopy(POSTGRES_SQL_SCHEMA)}
              className="px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-mono text-xs font-semibold flex items-center gap-1.5 transition"
            >
              {copied ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied SQL' : 'Copy DDL SQL'}</span>
            </button>
          </div>

          <pre className="p-4 rounded-xl bg-slate-900 font-mono text-xs text-indigo-300 overflow-x-auto border border-slate-800/80 leading-relaxed">
            {POSTGRES_SQL_SCHEMA}
          </pre>
        </div>
      )}

      {/* Tab 3: Internal AI Clipper Prompt & Schema */}
      {activeSubTab === 'prompt' && (
        <div className="bg-slate-950 text-slate-100 rounded-2xl border border-slate-800 p-6 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-400" />
              <h3 className="font-bold text-sm text-white font-mono">Internal LLM System Prompt & JSON Schema</h3>
            </div>

            <button
              onClick={() => handleCopy(AI_INTERNAL_PROMPT_TEMPLATE)}
              className="px-3.5 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-mono text-xs font-semibold flex items-center gap-1.5 transition"
            >
              {copied ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied Prompt' : 'Copy System Prompt'}</span>
            </button>
          </div>

          <pre className="p-4 rounded-xl bg-slate-900 font-mono text-xs text-purple-300 overflow-x-auto border border-slate-800/80 leading-relaxed">
            {AI_INTERNAL_PROMPT_TEMPLATE}
          </pre>
        </div>
      )}

    </div>
  );
};
