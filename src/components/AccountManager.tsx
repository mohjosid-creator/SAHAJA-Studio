import React, { useState } from 'react';
import {
  Users,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Key,
  Lock,
  Sliders,
  ShieldCheck,
  Plus,
  Search,
  ExternalLink,
  Settings2,
  Trash2,
  Youtube,
  Instagram,
  Facebook,
  Share2
} from 'lucide-react';
import { SocialAccount, PlatformType } from '../types';

interface AccountManagerProps {
  accounts: SocialAccount[];
  onUpdateAccount: (account: SocialAccount) => void;
}

export const AccountManager: React.FC<AccountManagerProps> = ({
  accounts,
  onUpdateAccount,
}) => {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingAccount, setEditingAccount] = useState<SocialAccount | null>(null);

  const filteredAccounts = accounts.filter((acc) => {
    const matchesFilter =
      selectedFilter === 'all' || acc.platform === selectedFilter;
    const matchesSearch =
      acc.accountName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      acc.handle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      acc.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getPlatformIcon = (platform: PlatformType) => {
    switch (platform) {
      case 'youtube':
        return <Youtube className="w-4 h-4 text-red-500" />;
      case 'instagram':
        return <Instagram className="w-4 h-4 text-pink-500" />;
      case 'tiktok':
        return <Share2 className="w-4 h-4 text-slate-900 dark:text-white" />;
      case 'facebook':
        return <Facebook className="w-4 h-4 text-blue-600" />;
    }
  };

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Users className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            <span>20 Multi-Account Manager & Credentials Vault</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Manage 20 social media channels (YT Shorts, IG Reels, TikTok, FB Reels) with isolated rate limits and auto-refresh tokens
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-xs font-semibold flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" />
            <span>Anti-Spam Rate Buffer: Active</span>
          </div>
        </div>
      </div>

      {/* Filter Tabs & Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
          {[
            { id: 'all', label: 'All 20 Accounts' },
            { id: 'youtube', label: 'YouTube Shorts (5)' },
            { id: 'instagram', label: 'IG Reels (5)' },
            { id: 'tiktok', label: 'TikTok (5)' },
            { id: 'facebook', label: 'FB Reels (5)' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedFilter(tab.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                selectedFilter === tab.id
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
          <input
            type="text"
            placeholder="Search account name, handle..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs outline-none"
          />
        </div>
      </div>

      {/* Accounts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAccounts.map((acc) => (
          <div
            key={acc.id}
            className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-xs hover:border-indigo-500 dark:hover:border-indigo-500 transition-all flex flex-col justify-between space-y-4"
          >
            <div>
              {/* Top Row: Account Number, Platform, Status */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-mono text-[11px] font-bold flex items-center justify-center">
                    #{acc.accountNumber}
                  </span>
                  <div className="flex items-center gap-1">
                    {getPlatformIcon(acc.platform)}
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                      {acc.platform}
                    </span>
                  </div>
                </div>

                <span className={`px-2.5 py-0.5 text-[10px] font-bold rounded-full uppercase flex items-center gap-1 ${
                  acc.status === 'connected'
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                    : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                }`}>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  <span>{acc.status}</span>
                </span>
              </div>

              {/* Profile Main Info */}
              <div className="flex items-center gap-3 mt-3">
                <img
                  src={acc.avatarUrl}
                  alt={acc.accountName}
                  className="w-12 h-12 rounded-full object-cover border-2 border-slate-200 dark:border-slate-700"
                />
                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white line-clamp-1">
                    {acc.accountName}
                  </h3>
                  <p className="text-xs font-mono text-indigo-600 dark:text-indigo-400">
                    {acc.handle}
                  </p>
                  <p className="text-[11px] text-slate-500 font-medium">
                    {acc.category} • {(acc.followers / 1000).toFixed(0)}k Followers
                  </p>
                </div>
              </div>

              {/* Metrics & Limits */}
              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 grid grid-cols-2 gap-2 text-xs">
                <div className="bg-slate-50 dark:bg-slate-800/60 p-2.5 rounded-xl">
                  <span className="text-[10px] text-slate-400 block uppercase">Daily Posts</span>
                  <span className="font-bold text-slate-900 dark:text-white">
                    {acc.dailyPostedCount} / {acc.dailyPostLimit} Max
                  </span>
                </div>
                <div className="bg-slate-50 dark:bg-slate-800/60 p-2.5 rounded-xl">
                  <span className="text-[10px] text-slate-400 block uppercase">Rate Limit Delay</span>
                  <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                    {acc.rateLimitDelaySec}s Delay
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span className="text-[10px] text-slate-400 font-mono">
                OAuth Exp: {acc.oauthTokenExpiry}
              </span>

              <button
                onClick={() => setEditingAccount(acc)}
                className="px-3 py-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 text-indigo-700 dark:text-indigo-300 font-semibold text-xs flex items-center gap-1 transition"
              >
                <Settings2 className="w-3.5 h-3.5" />
                <span>Configure OAuth</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Account Credentials Modal */}
      {editingAccount && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 max-w-lg w-full space-y-5 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <Key className="w-5 h-5 text-indigo-500" />
                <h3 className="font-bold text-base text-slate-900 dark:text-white">
                  OAuth & Rate Limit Settings for #{editingAccount.accountNumber} {editingAccount.accountName}
                </h3>
              </div>
              <button
                onClick={() => setEditingAccount(null)}
                className="text-slate-400 hover:text-white font-bold"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-600 dark:text-slate-400 mb-1 font-semibold">Account Handle</label>
                <input
                  type="text"
                  value={editingAccount.handle}
                  onChange={(e) => setEditingAccount({ ...editingAccount, handle: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-600 dark:text-slate-400 mb-1 font-semibold">Daily Post Limit (Anti-Spam Safety)</label>
                <input
                  type="number"
                  value={editingAccount.dailyPostLimit}
                  onChange={(e) => setEditingAccount({ ...editingAccount, dailyPostLimit: parseInt(e.target.value) || 1 })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-600 dark:text-slate-400 mb-1 font-semibold">Rate Limit Stagger Delay (Seconds between posts)</label>
                <input
                  type="number"
                  value={editingAccount.rateLimitDelaySec}
                  onChange={(e) => setEditingAccount({ ...editingAccount, rateLimitDelaySec: parseInt(e.target.value) || 60 })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-600 dark:text-slate-400 mb-1 font-semibold">OAuth Refresh Token / API Key</label>
                <input
                  type="password"
                  value="ya29.a0Axoo-8X91293812039810293120"
                  readOnly
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800/80 text-slate-500 font-mono outline-none"
                />
              </div>
            </div>

            <div className="pt-3 flex justify-end gap-3 border-t border-slate-200 dark:border-slate-800">
              <button
                onClick={() => setEditingAccount(null)}
                className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  onUpdateAccount(editingAccount);
                  setEditingAccount(null);
                }}
                className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-md shadow-indigo-600/30"
              >
                Save Account Credentials
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
