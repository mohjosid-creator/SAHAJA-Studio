import React, { useState } from 'react';
import {
  Settings,
  Building,
  Mail,
  MapPin,
  Phone,
  Palette,
  Key,
  ShieldCheck,
  CheckCircle2,
  Save,
  Cpu,
  Layers
} from 'lucide-react';
import { SystemSettings, ThemePreset } from '../types';

interface SystemSettingsProps {
  settings: SystemSettings;
  onUpdateSettings: (newSettings: SystemSettings) => void;
}

export const SystemSettingsView: React.FC<SystemSettingsProps> = ({
  settings,
  onUpdateSettings,
}) => {
  const [formData, setFormData] = useState<SystemSettings>(settings);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const themeOptions: { id: ThemePreset; name: string; desc: string }[] = [
    { id: 'sleek-interface', name: 'Sleek Interface', desc: 'Modern smooth borders with soft indigo accents' },
    { id: 'bento-grid', name: 'Bento Grid', desc: 'Structured grid blocks with strong contrast boundaries' },
    { id: 'frosted-glass', name: 'Frosted Glass', desc: 'Glassmorphism blur effects with translucent panels' },
    { id: 'clean-minimalism', name: 'Clean Minimalism', desc: 'Generous negative space, sharp typography, zero clutter' },
    { id: 'high-density', name: 'High Density', desc: 'Compact data-dense rows for power users' },
    { id: 'editorial-aesthetic', name: 'Editorial Aesthetic', desc: 'Serif/sans balance with magazine layout styling' },
    { id: 'elegant-dark', name: 'Elegant Dark', desc: 'Deep dark twilight mode with glowing subtle highlights' },
    { id: 'geometric-balance', name: 'Geometric Balance', desc: 'Mathematical symmetry with rounded corner calculations' },
    { id: 'professional-polish', name: 'Professional Polish', desc: 'Corporate enterprise layout with slate tones' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSettings(formData);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Settings className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            <span>Pengaturan Sistem, Identitas & Preset UI Theme</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Atur Nama Aplikasi, Nama Perusahaan, Alamat Kontak, API Keys, dan pilih 9 Mode Tema Visual UI
          </p>
        </div>

        {savedSuccess && (
          <div className="px-4 py-2 rounded-xl bg-emerald-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg animate-fade-in">
            <CheckCircle2 className="w-4 h-4" />
            <span>Pengaturan Berhasil Disimpan!</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* Section 1: System & Company Identity */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-6 shadow-xs">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
            <Building className="w-4 h-4 text-indigo-500" />
            <span>Pengaturan Identitas Sistem & Perusahaan (Asiacomptech)</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
            <div>
              <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">
                Nama Aplikasi
              </label>
              <input
                type="text"
                value={formData.appName}
                onChange={(e) => setFormData({ ...formData, appName: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-bold outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">
                Nama Perusahaan
              </label>
              <input
                type="text"
                value={formData.companyName}
                onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-bold outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">
                Alamat Kontak
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                <input
                  type="text"
                  value={formData.contactAddress}
                  onChange={(e) => setFormData({ ...formData, contactAddress: e.target.value })}
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">
                  Contact Email
                </label>
                <input
                  type="email"
                  value={formData.contactEmail}
                  onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">
                  Contact Phone
                </label>
                <input
                  type="text"
                  value={formData.contactPhone}
                  onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: UI Theme Mode Selection (9 Themes) */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-6 shadow-xs">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Palette className="w-4 h-4 text-purple-500" />
              <span>Pilihan Mode Tema Tampilan (Select UI Theme Preset)</span>
            </h2>

            <span className="text-xs font-mono font-bold text-purple-600 dark:text-purple-400 capitalize">
              Active: {formData.activeTheme.replace('-', ' ')}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {themeOptions.map((theme) => {
              const isSelected = formData.activeTheme === theme.id;
              return (
                <div
                  key={theme.id}
                  onClick={() => setFormData({ ...formData, activeTheme: theme.id })}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-purple-50 dark:bg-purple-950/80 border-purple-600 text-purple-950 dark:text-purple-100 shadow-md ring-2 ring-purple-500/50'
                      : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-xs">{theme.name}</span>
                    {isSelected && <CheckCircle2 className="w-4 h-4 text-purple-600 dark:text-purple-400" />}
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">{theme.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Section 3: API Keys & Credentials Integration */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-6 shadow-xs">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
            <Key className="w-4 h-4 text-indigo-500" />
            <span>Integrasi API Credentials (Manual Input)</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
            <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-between">
              <div>
                <p className="font-bold text-slate-900 dark:text-white">Gemini 3.6 Flash API Key</p>
                <p className="text-[10px] text-slate-400">Environment Injected Server-Side</p>
              </div>
              <span className="px-2.5 py-1 text-[10px] font-bold rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                ● Configured
              </span>
            </div>

            <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-between">
              <div>
                <p className="font-bold text-slate-900 dark:text-white">Groq / OpenAI Whisper API</p>
                <p className="text-[10px] text-slate-400">Audio Word-Timestamp Transcription</p>
              </div>
              <span className="px-2.5 py-1 text-[10px] font-bold rounded bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
                ● Connected
              </span>
            </div>

            <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-between">
              <div>
                <p className="font-bold text-slate-900 dark:text-white">YouTube Data API v3 OAuth</p>
                <p className="text-[10px] text-slate-400">5 Shorts Accounts OAuth Matrix</p>
              </div>
              <span className="px-2.5 py-1 text-[10px] font-bold rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                ● Ready
              </span>
            </div>

            <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-between">
              <div>
                <p className="font-bold text-slate-900 dark:text-white">Meta Graph API v20 (IG & FB)</p>
                <p className="text-[10px] text-slate-400">10 Reels Accounts OAuth Matrix</p>
              </div>
              <span className="px-2.5 py-1 text-[10px] font-bold rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                ● Ready
              </span>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="px-8 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 flex items-center gap-2 transition"
          >
            <Save className="w-4 h-4" />
            <span>Simpan Semua Pengaturan Sistem & Tema</span>
          </button>
        </div>

      </form>

    </div>
  );
};
