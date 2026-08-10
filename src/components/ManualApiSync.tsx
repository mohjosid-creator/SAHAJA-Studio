import React, { useState } from 'react';
import {
  Database,
  Terminal,
  Upload,
  CheckCircle2,
  AlertCircle,
  Copy,
  RefreshCw,
  Send,
  Sliders,
  Code2,
  Share2
} from 'lucide-react';
import { ManualApiSyncPayload } from '../types';

interface ManualApiSyncProps {
  onSyncComplete: (data: any) => void;
}

export const ManualApiSync: React.FC<ManualApiSyncProps> = ({ onSyncComplete }) => {
  const [sourceType, setSourceType] = useState<'youtube' | 'podcast_rss' | 'webhook' | 'custom_json'>('custom_json');
  const [jsonInput, setJsonInput] = useState<string>(
    JSON.stringify(
      {
        sourceType: 'youtube_batch_sync',
        videoUrl: 'https://www.youtube.com/watch?v=2v8d0y5b_Xk',
        transcriptText: 'Stop using basic loops for AI Agent workflows! Here are 3 Python optimizations using Celery and Redis...',
        autoSchedule: true,
        targetAccountIds: ['acc-yt-1', 'acc-ig-6', 'acc-tt-11', 'acc-fb-16'],
        publishTime: new Date(Date.now() + 86400000).toISOString(),
        customMetadata: {
          client: 'Asiacomptech External Sync',
          priority: 'high',
          tags: ['Python', 'FastAPI', 'Automation']
        }
      },
      null,
      2
    )
  );

  const [syncStatus, setSyncStatus] = useState<'idle' | 'syncing' | 'success' | 'error'>('idle');
  const [syncLog, setSyncLog] = useState<string | null>(null);

  const handleExecuteSync = async () => {
    setSyncStatus('syncing');
    setSyncLog('Validating JSON payload schema and testing endpoint integration...');

    try {
      const parsed = JSON.parse(jsonInput);
      
      const response = await fetch('/api/manual-sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed),
      });

      if (response.ok) {
        const data = await response.json();
        setSyncStatus('success');
        setSyncLog(`✅ Successfully synced ${parsed.sourceType || 'external payload'} into PostgreSQL Database! Records updated.`);
        onSyncComplete(data);
      } else {
        setSyncStatus('error');
        setSyncLog('❌ Synchronization failed. Check API route or JSON syntax.');
      }
    } catch (err: any) {
      setSyncStatus('error');
      setSyncLog(`❌ Invalid JSON Payload Syntax: ${err.message}`);
    }
  };

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Database className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            <span>Manual API Input & External Data Sync Tool</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Paste raw JSON payloads, RSS podcast feeds, or external webhook data directly into the system database
          </p>
        </div>
      </div>

      {/* Sync Mode Selector */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { id: 'custom_json', title: 'Raw JSON Payload', desc: 'Direct paste batch clips metadata' },
          { id: 'youtube', title: 'YouTube Playlist Sync', desc: 'Auto-pull via Data API v3' },
          { id: 'podcast_rss', title: 'Podcast RSS Feed', desc: 'MP3 Audio + XML transcript' },
          { id: 'webhook', title: 'Webhook Endpoint', desc: 'Ingest live external webhooks' },
        ].map((item) => (
          <div
            key={item.id}
            onClick={() => setSourceType(item.id as any)}
            className={`p-4 rounded-xl border cursor-pointer transition-all ${
              sourceType === item.id
                ? 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-500 text-indigo-900 dark:text-indigo-200 shadow-sm'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-300'
            }`}
          >
            <h3 className="font-bold text-xs mb-1">{item.title}</h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* JSON Payload Editor & Sync Action */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-xs">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Code2 className="w-4 h-4 text-indigo-500" />
            <span>External Sync JSON Payload Editor</span>
          </h2>

          <button
            onClick={() => {
              navigator.clipboard.writeText(jsonInput);
              alert('JSON copied to clipboard!');
            }}
            className="text-xs font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-white flex items-center gap-1"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>Copy Template</span>
          </button>
        </div>

        <textarea
          rows={12}
          value={jsonInput}
          onChange={(e) => setJsonInput(e.target.value)}
          className="w-full p-4 rounded-xl font-mono text-xs bg-slate-950 text-indigo-300 border border-slate-800 outline-none focus:ring-2 focus:ring-indigo-500"
        />

        {syncLog && (
          <div className={`p-3 rounded-xl font-mono text-xs flex items-center gap-2 ${
            syncStatus === 'success'
              ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
              : syncStatus === 'error'
              ? 'bg-red-950 text-red-300 border border-red-800'
              : 'bg-slate-800 text-slate-200'
          }`}>
            <Terminal className="w-4 h-4 shrink-0" />
            <span>{syncLog}</span>
          </div>
        )}

        <div className="flex justify-end pt-2">
          <button
            onClick={handleExecuteSync}
            disabled={syncStatus === 'syncing'}
            className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md shadow-indigo-600/30 flex items-center gap-2 transition disabled:opacity-50"
          >
            {syncStatus === 'syncing' ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
            <span>Synchronize External Data to PostgreSQL</span>
          </button>
        </div>
      </div>

    </div>
  );
};
