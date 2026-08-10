import React from 'react';
import { ShieldCheck, Activity, Cpu } from 'lucide-react';

interface FooterProps {
  appName: string;
  companyName: string;
}

export const Footer: React.FC<FooterProps> = ({ appName, companyName }) => {
  return (
    <footer className="mt-12 border-t border-slate-200 dark:border-slate-800 py-6 px-4 bg-slate-50/50 dark:bg-slate-900/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-600 dark:text-slate-400">
        
        {/* System Identity & Status */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <Activity className="w-3.5 h-3.5" />
            <span>Status: Active • System Operational</span>
          </div>
          <span className="hidden sm:inline text-slate-300 dark:text-slate-700">•</span>
          <div className="flex items-center gap-1 font-mono">
            <Cpu className="w-3.5 h-3.5 text-indigo-500" />
            <span>{appName} ({companyName})</span>
          </div>
        </div>

        {/* Mandatory Specific Badge Signature */}
        <div className="flex items-center justify-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-800/80 shadow-xs font-semibold text-slate-800 dark:text-slate-200 tracking-wide">
            <ShieldCheck className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span>Footer By MasJoe @Asiacomptech 2027</span>
          </div>
        </div>

        {/* Copyright & Info */}
        <div className="text-right font-mono text-[11px] text-slate-500">
          <span>Celery Queue Engine v2.5 • Multi-Account Scheduler</span>
        </div>

      </div>
    </footer>
  );
};
