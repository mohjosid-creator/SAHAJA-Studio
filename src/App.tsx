import React, { useState } from 'react';
import { MOCK_ACCOUNTS } from './data/mockAccounts';
import { INITIAL_CLIPS } from './data/mockClips';
import { SocialAccount, VideoClip, PostSchedule, SystemSettings, ThemePreset } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { DashboardOverview } from './components/DashboardOverview';
import { VideoClipper } from './components/VideoClipper';
import { AccountManager } from './components/AccountManager';
import { SchedulerDashboard } from './components/SchedulerDashboard';
import { ManualApiSync } from './components/ManualApiSync';
import { SystemArchitectureView } from './components/SystemArchitectureView';
import { ProductionCodeExport } from './components/ProductionCodeExport';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import { SystemSettingsView } from './components/SystemSettings';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [accounts, setAccounts] = useState<SocialAccount[]>(MOCK_ACCOUNTS);
  const [clips, setClips] = useState<VideoClip[]>(INITIAL_CLIPS);
  const [selectedClip, setSelectedClip] = useState<VideoClip | null>(null);

  // Initial Mock Schedules for Accounts
  const [schedules, setSchedules] = useState<PostSchedule[]>([
    {
      id: 'sched-1',
      clipId: 'clip-101',
      clipTitle: 'The Unspoken Reality of AGI in 2027',
      clipHook: 'Why everyone is WRONG about AGI timelines...',
      accountId: 'acc-yt-1',
      accountName: 'Tech Shorts Daily',
      platform: 'youtube',
      scheduledTime: new Date(Date.now() + 3600000 * 2).toISOString(),
      timezone: 'UTC',
      customTitle: 'The Unspoken Reality of AGI in 2027 #Shorts',
      customCaption: 'Why everyone is WRONG about AGI timelines.',
      customHashtags: ['#AI', '#OpenAI', '#Shorts'],
      status: 'pending',
      retryCount: 0,
      maxRetries: 3,
      isManualOverride: false,
      updatedAt: new Date().toISOString(),
    },
    {
      id: 'sched-2',
      clipId: 'clip-102',
      clipTitle: 'The $100 Billion Chip Risk No One Saw Coming',
      clipHook: 'This single decision saved NVIDIA from bankruptcy in 1997.',
      accountId: 'acc-ig-6',
      accountName: 'Viral Reel Digest',
      platform: 'instagram',
      scheduledTime: new Date(Date.now() + 3600000 * 5).toISOString(),
      timezone: 'UTC',
      customTitle: 'The $100 Billion Chip Bet #Reels',
      customCaption: 'Jensen Huang made a bet that changed computing history.',
      customHashtags: ['#NVIDIA', '#Reels', '#TechHistory'],
      status: 'pending',
      retryCount: 0,
      maxRetries: 3,
      isManualOverride: false,
      updatedAt: new Date().toISOString(),
    },
    {
      id: 'sched-3',
      clipId: 'clip-103',
      clipTitle: '3 Python Code Secrets Senior AI Engineers Use',
      clipHook: 'Stop using basic loops for AI Agent workflows!',
      accountId: 'acc-tt-11',
      accountName: 'AI Byte Size TikTok',
      platform: 'tiktok',
      scheduledTime: new Date(Date.now() - 3600000 * 4).toISOString(),
      timezone: 'UTC',
      customTitle: '3 Python Code Secrets Senior AI Engineers Use',
      customCaption: '3 Python optimizations for building production-ready AI pipelines.',
      customHashtags: ['#Python', '#FastAPI', '#TikTokTech'],
      status: 'published',
      postUrl: 'https://www.tiktok.com/@aabytesizett/video/739120391203',
      retryCount: 0,
      maxRetries: 3,
      isManualOverride: false,
      updatedAt: new Date().toISOString(),
    },
    {
      id: 'sched-4',
      clipId: 'clip-104',
      clipTitle: 'How 1 Person Posts 100 Shorts/Day using AI',
      clipHook: 'How to scale 20 social channels without getting shadowbanned!',
      accountId: 'acc-fb-16',
      accountName: 'Asiacomptech Innovation FB',
      platform: 'facebook',
      scheduledTime: new Date(Date.now() + 3600000 * 8).toISOString(),
      timezone: 'UTC',
      customTitle: 'Scale 20 Social Channels with AutoClip Pro',
      customCaption: 'Automating multi-account distribution safely requires smart rate limiting.',
      customHashtags: ['#Automation', '#Asiacomptech', '#FBReels'],
      status: 'pending',
      retryCount: 0,
      maxRetries: 3,
      isManualOverride: true,
      updatedAt: new Date().toISOString(),
    }
  ]);

  // System Settings state
  const [systemSettings, setSystemSettings] = useState<SystemSettings>({
    appName: 'AutoClip Pro',
    companyName: 'Asiacomptech Solutions',
    contactAddress: 'Jl. Teknologi AI No. 2027, Tech Hub Jakarta',
    contactEmail: 'contact@asiacomptech.com',
    contactPhone: '+62 812-3456-2027',
    activeTheme: 'sleek-interface',
    rateLimitDelaySec: 180,
    maxConcurrentRenderJobs: 4,
    autoPostEnabled: true,
    geminiApiKeyConfigured: true,
    whisperApiConfigured: true,
    youtubeApiConfigured: true,
    metaGraphApiConfigured: true,
    tiktokApiConfigured: true,
  });

  const handleUpdateAccount = (updatedAcc: SocialAccount) => {
    setAccounts(prev => prev.map(a => a.id === updatedAcc.id ? updatedAcc : a));
  };

  const handleSaveClip = (clip: VideoClip) => {
    setClips(prev => {
      const exists = prev.some(c => c.id === clip.id);
      if (exists) return prev.map(c => c.id === clip.id ? clip : c);
      return [clip, ...prev];
    });
  };

  const handleScheduleClipToAllAccounts = (clip: VideoClip) => {
    // Generate new schedule entries for selected target accounts
    const newSchedules: PostSchedule[] = accounts.slice(0, 4).map((acc, index) => ({
      id: `sched-${Date.now()}-${acc.id}`,
      clipId: clip.id,
      clipTitle: clip.clipTitle,
      clipHook: clip.hook,
      accountId: acc.id,
      accountName: acc.accountName,
      platform: acc.platform,
      scheduledTime: new Date(Date.now() + 3600000 * (index + 1) * 2).toISOString(),
      timezone: 'UTC',
      customTitle: clip.clipTitle,
      customCaption: clip.caption,
      customHashtags: clip.suggestedHashtags,
      status: 'pending',
      retryCount: 0,
      maxRetries: 3,
      isManualOverride: false,
      updatedAt: new Date().toISOString(),
    }));

    setSchedules(prev => [...newSchedules, ...prev]);
    setActiveTab('scheduler');
  };

  const handleUpdateSchedule = (updatedSched: PostSchedule) => {
    setSchedules(prev => prev.map(s => s.id === updatedSched.id ? updatedSched : s));
  };

  // Get theme CSS modifier class
  const getThemeWrapperClass = (theme: ThemePreset) => {
    switch (theme) {
      case 'bento-grid':
        return 'font-sans tracking-tight bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100';
      case 'frosted-glass':
        return 'font-sans bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-slate-100';
      case 'clean-minimalism':
        return 'font-sans bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100';
      case 'high-density':
        return 'font-mono text-xs bg-slate-900 text-slate-100';
      case 'editorial-aesthetic':
        return 'font-serif bg-stone-50 dark:bg-stone-900 text-stone-900 dark:text-stone-100';
      case 'elegant-dark':
        return 'font-sans bg-slate-950 text-slate-100';
      case 'geometric-balance':
        return 'font-sans bg-zinc-900 text-zinc-100';
      case 'professional-polish':
        return 'font-sans bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100';
      default:
        return 'font-sans bg-slate-950 text-slate-100';
    }
  };

  const connectedCount = accounts.filter(a => a.status === 'connected').length;

  return (
    <div className={`min-h-screen transition-colors duration-300 ${getThemeWrapperClass(systemSettings.activeTheme)}`}>
      {/* Header Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        appName={systemSettings.appName}
        companyName={systemSettings.companyName}
        activeTheme={systemSettings.activeTheme}
        connectedAccountCount={connectedCount}
        totalAccountCount={accounts.length}
      />

      {/* Main Content View */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {activeTab === 'dashboard' && (
          <DashboardOverview
            clips={clips}
            accounts={accounts}
            schedules={schedules}
            setActiveTab={setActiveTab}
            onSelectClip={(c) => setSelectedClip(c)}
          />
        )}

        {activeTab === 'clipper' && (
          <VideoClipper
            selectedClip={selectedClip}
            onSaveClip={handleSaveClip}
            onScheduleClip={handleScheduleClipToAllAccounts}
          />
        )}

        {activeTab === 'accounts' && (
          <AccountManager
            accounts={accounts}
            onUpdateAccount={handleUpdateAccount}
          />
        )}

        {activeTab === 'scheduler' && (
          <SchedulerDashboard
            schedules={schedules}
            accounts={accounts}
            onUpdateSchedule={handleUpdateSchedule}
            onAddSchedule={(s) => setSchedules(prev => [s, ...prev])}
          />
        )}

        {activeTab === 'analytics' && <AnalyticsDashboard />}

        {activeTab === 'manual-sync' && (
          <ManualApiSync
            onSyncComplete={(data) => {
              console.log('Sync complete:', data);
            }}
          />
        )}

        {activeTab === 'architecture' && <SystemArchitectureView />}

        {activeTab === 'python-code' && <ProductionCodeExport />}

        {activeTab === 'settings' && (
          <SystemSettingsView
            settings={systemSettings}
            onUpdateSettings={(newSet) => setSystemSettings(newSet)}
          />
        )}
      </main>

      {/* Footer with mandatory badge signature */}
      <Footer
        appName={systemSettings.appName}
        companyName={systemSettings.companyName}
      />
    </div>
  );
}
