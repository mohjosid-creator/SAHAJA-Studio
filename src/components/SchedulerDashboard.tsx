import React, { useState } from 'react';
import {
  Calendar,
  Clock,
  Edit3,
  Trash2,
  CheckCircle2,
  Play,
  Zap,
  Globe,
  Sliders,
  AlertCircle,
  Plus,
  RotateCcw,
  Tag
} from 'lucide-react';
import { PostSchedule, SocialAccount, ScheduleStatus } from '../types';

interface SchedulerDashboardProps {
  schedules: PostSchedule[];
  accounts: SocialAccount[];
  onUpdateSchedule: (schedule: PostSchedule) => void;
  onAddSchedule: (schedule: PostSchedule) => void;
}

export const SchedulerDashboard: React.FC<SchedulerDashboardProps> = ({
  schedules,
  accounts,
  onUpdateSchedule,
  onAddSchedule,
}) => {
  const [editingSchedule, setEditingSchedule] = useState<PostSchedule | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [executingTaskLog, setExecutingTaskLog] = useState<string | null>(null);

  const filteredSchedules = schedules.filter(s => {
    if (filterStatus === 'all') return true;
    return s.status === filterStatus;
  });

  const handleSimulateCeleryRun = (sched: PostSchedule) => {
    setExecutingTaskLog(`[Celery Worker #2027] Executing posting task for ${sched.accountName} (${sched.platform})...`);
    
    setTimeout(() => {
      const updated: PostSchedule = {
        ...sched,
        status: 'published',
        postUrl: `https://${sched.platform}.com/reel/pub_${Date.now()}`,
        updatedAt: new Date().toISOString()
      };
      onUpdateSchedule(updated);
      setExecutingTaskLog(`✅ Successfully published to ${sched.accountName}! URL: ${updated.postUrl}`);
      setTimeout(() => setExecutingTaskLog(null), 4000);
    }, 1500);
  };

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Calendar className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            <span>Multi-Account Scheduler & Manual Schedule Override Engine</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Override posting timestamps, custom captions, hashtags, and destination accounts across 20 social channels
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3.5 py-1.5 rounded-xl bg-purple-50 dark:bg-purple-950 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 text-xs font-semibold flex items-center gap-1.5">
            <Globe className="w-4 h-4 text-purple-500" />
            <span>Timezone Auto-Align: UTC / Local</span>
          </div>
        </div>
      </div>

      {/* Execution Monitor Notification Banner */}
      {executingTaskLog && (
        <div className="p-4 rounded-xl bg-slate-900 border border-indigo-500/50 text-indigo-300 font-mono text-xs flex items-center gap-3 shadow-lg animate-fade-in">
          <Zap className="w-4 h-4 text-amber-400 animate-bounce" />
          <span className="flex-1">{executingTaskLog}</span>
        </div>
      )}

      {/* Filter Tabs */}
      <div className="flex items-center justify-between gap-4 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          {[
            { id: 'all', label: 'All Schedules' },
            { id: 'pending', label: 'Pending' },
            { id: 'queued', label: 'Queued in Celery' },
            { id: 'published', label: 'Published' },
            { id: 'overridden', label: 'Manual Overridden' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilterStatus(tab.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                filterStatus === tab.id
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Schedules List Table / Cards */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between font-semibold text-xs text-slate-500 dark:text-slate-400">
          <span>Scheduled Clips & Target Account</span>
          <span>Publish Time & Override Status</span>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {filteredSchedules.map((sched) => (
            <div
              key={sched.id}
              className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors"
            >
              {/* Left Info: Clip Hook + Account Name */}
              <div className="space-y-1.5 max-w-xl">
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 text-[10px] font-bold uppercase rounded-md ${
                    sched.platform === 'youtube'
                      ? 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300'
                      : sched.platform === 'instagram'
                      ? 'bg-pink-100 text-pink-700 dark:bg-pink-950 dark:text-pink-300'
                      : sched.platform === 'tiktok'
                      ? 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200'
                      : 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300'
                  }`}>
                    {sched.platform}
                  </span>
                  <span className="font-bold text-xs text-slate-900 dark:text-white">{sched.accountName}</span>
                  {sched.isManualOverride && (
                    <span className="px-2 py-0.5 text-[9px] font-extrabold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 rounded uppercase">
                      Manual Override
                    </span>
                  )}
                </div>

                <h3 className="font-bold text-sm text-slate-900 dark:text-white">{sched.customTitle || sched.clipTitle}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 italic">"{sched.customCaption}"</p>
                <div className="flex flex-wrap gap-1 pt-1">
                  {sched.customHashtags.map(tag => (
                    <span key={tag} className="text-[10px] font-mono text-indigo-500 font-semibold">{tag}</span>
                  ))}
                </div>
              </div>

              {/* Right Info: Time & Execution Actions */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className="text-left sm:text-right space-y-1 font-mono text-xs">
                  <div className="flex items-center gap-1.5 text-slate-800 dark:text-slate-200 font-bold">
                    <Clock className="w-3.5 h-3.5 text-indigo-500" />
                    <span>{new Date(sched.scheduledTime).toLocaleString()}</span>
                  </div>
                  <span className={`inline-block px-2 py-0.5 text-[10px] font-bold rounded uppercase ${
                    sched.status === 'published'
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                      : sched.status === 'pending'
                      ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300'
                      : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                  }`}>
                    Status: {sched.status}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setEditingSchedule(sched)}
                    className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold text-xs flex items-center gap-1 transition"
                  >
                    <Edit3 className="w-4 h-4 text-indigo-500" />
                    <span>Override</span>
                  </button>

                  <button
                    onClick={() => handleSimulateCeleryRun(sched)}
                    disabled={sched.status === 'published'}
                    className="p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white font-bold text-xs flex items-center gap-1.5 transition shadow-sm"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Execute Now</span>
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>

      {/* Manual Schedule Override Modal */}
      {editingSchedule && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 max-w-xl w-full space-y-5 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <Sliders className="w-5 h-5 text-indigo-500" />
                <h3 className="font-bold text-base text-slate-900 dark:text-white">
                  Manual Schedule Override
                </h3>
              </div>
              <button
                onClick={() => setEditingSchedule(null)}
                className="text-slate-400 hover:text-white font-bold"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-600 dark:text-slate-400 mb-1 font-semibold">Target Social Account</label>
                <select
                  value={editingSchedule.accountId}
                  onChange={(e) => {
                    const acc = accounts.find(a => a.id === e.target.value);
                    if (acc) {
                      setEditingSchedule({
                        ...editingSchedule,
                        accountId: acc.id,
                        accountName: acc.accountName,
                        platform: acc.platform,
                      });
                    }
                  }}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-semibold outline-none"
                >
                  {accounts.map(a => (
                    <option key={a.id} value={a.id}>
                      #{a.accountNumber} {a.accountName} ({a.platform.toUpperCase()} • {a.handle})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-600 dark:text-slate-400 mb-1 font-semibold">Publish Date & Time (ISO / Local)</label>
                <input
                  type="datetime-local"
                  value={editingSchedule.scheduledTime.slice(0, 16)}
                  onChange={(e) => setEditingSchedule({ ...editingSchedule, scheduledTime: new Date(e.target.value).toISOString() })}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-mono outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-600 dark:text-slate-400 mb-1 font-semibold">Custom Title / Headline</label>
                <input
                  type="text"
                  value={editingSchedule.customTitle}
                  onChange={(e) => setEditingSchedule({ ...editingSchedule, customTitle: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-600 dark:text-slate-400 mb-1 font-semibold">Custom Caption</label>
                <textarea
                  rows={3}
                  value={editingSchedule.customCaption}
                  onChange={(e) => setEditingSchedule({ ...editingSchedule, customCaption: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white outline-none"
                />
              </div>
            </div>

            <div className="pt-3 flex justify-end gap-3 border-t border-slate-200 dark:border-slate-800">
              <button
                onClick={() => setEditingSchedule(null)}
                className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  const updated: PostSchedule = {
                    ...editingSchedule,
                    isManualOverride: true,
                    status: 'pending',
                    updatedAt: new Date().toISOString()
                  };
                  onUpdateSchedule(updated);
                  setEditingSchedule(null);
                }}
                className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-md shadow-indigo-600/30"
              >
                Apply Schedule Override
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
