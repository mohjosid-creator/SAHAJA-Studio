import React from 'react';
import {
  Video,
  Users,
  Calendar,
  Database,
  Terminal,
  Code2,
  Settings,
  Sparkles,
  Layers,
  Cpu,
  RefreshCw,
  TrendingUp
} from 'lucide-react';
import { ThemePreset } from '../types';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  appName: string;
  companyName: string;
  activeTheme: ThemePreset;
  connectedAccountCount: number;
  totalAccountCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  appName,
  companyName,
  activeTheme,
  connectedAccountCount,
  totalAccountCount,
}) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Layers },
    { id: 'clipper', label: 'AI Video Clipper', icon: Video, badge: 'AI Powered' },
    { id: 'accounts', label: '20 Accounts', icon: Users, count: `${connectedAccountCount}/${totalAccountCount}` },
    { id: 'scheduler', label: 'Scheduler Override', icon: Calendar },
    { id: 'analytics', label: 'Analytics & A/B Hooks', icon: TrendingUp, badge: 'v3.0 New' },
    { id: 'manual-sync', label: 'Manual API Sync', icon: Database },
    { id: 'architecture', label: 'Architecture & Schema', icon: Terminal },
    { id: 'python-code', label: 'Python Backend Code', icon: Code2 },
    { id: 'settings', label: 'System & Theme', icon: Settings },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Logo & Brand Identity */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 flex items-center justify-center text-white shadow-md shadow-indigo-500/20">
              <Sparkles className="w-5 h-5 animate-spin-slow" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg tracking-tight text-slate-900 dark:text-white">
                  {appName}
                </span>
                <span className="px-2 py-0.5 text-[10px] uppercase tracking-wider font-extrabold rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-xs">
                  v3.0 Pro
                </span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1 font-mono">
                <Cpu className="w-3 h-3 text-emerald-500" />
                <span>{companyName}</span>
              </p>
            </div>
          </div>

          {/* Quick Info Badges */}
          <div className="hidden lg:flex items-center gap-3">
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-mono text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
              <RefreshCw className="w-3.5 h-3.5 text-indigo-500 animate-spin" style={{ animationDuration: '6s' }} />
              <span>Accounts: <strong className="text-indigo-600 dark:text-indigo-400">{connectedAccountCount} Active</strong> / {totalAccountCount}</span>
            </div>
            <div className="px-3 py-1 rounded-lg bg-purple-50 dark:bg-purple-950/60 text-xs font-mono text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 capitalize">
              Theme: <strong>{activeTheme.replace('-', ' ')}</strong>
            </div>
          </div>

        </div>

        {/* Navigation Tabs Bar */}
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar py-2 border-t border-slate-100 dark:border-slate-800/80">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-600/30 font-semibold'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-500 dark:text-slate-400'}`} />
                <span>{item.label}</span>
                {item.badge && (
                  <span className={`px-1.5 py-0.2 text-[9px] font-bold uppercase rounded ${
                    isActive ? 'bg-white/20 text-white' : 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-200'
                  }`}>
                    {item.badge}
                  </span>
                )}
                {item.count && (
                  <span className={`px-1.5 py-0.2 text-[10px] font-mono rounded ${
                    isActive ? 'bg-white/20 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                  }`}>
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
