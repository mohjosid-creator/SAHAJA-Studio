import React from 'react';
import {
  Video,
  Users,
  Calendar,
  Sparkles,
  TrendingUp,
  Play,
  Share2,
  Clock,
  CheckCircle2,
  AlertTriangle,
  ArrowUpRight,
  Zap,
  Activity,
  Layers,
  ChevronRight
} from 'lucide-react';
import { VideoClip, SocialAccount, PostSchedule } from '../types';

interface DashboardOverviewProps {
  clips: VideoClip[];
  accounts: SocialAccount[];
  schedules: PostSchedule[];
  setActiveTab: (tab: string) => void;
  onSelectClip: (clip: VideoClip) => void;
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({
  clips,
  accounts,
  schedules,
  setActiveTab,
  onSelectClip,
}) => {
  const totalClips = clips.length;
  const readyClips = clips.filter(c => c.status === 'ready' || c.status === 'scheduled').length;
  const connectedAccounts = accounts.filter(a => a.status === 'connected').length;
  const pendingSchedules = schedules.filter(s => s.status === 'pending' || s.status === 'queued').length;
  const publishedSchedules = schedules.filter(s => s.status === 'published').length;

  return (
    <div className="space-y-8">
      
      {/* Top Banner & Quick Hero Overview */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white p-6 md:p-8 border border-slate-800 shadow-xl">
        <div className="absolute -right-10 -bottom-10 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold border border-indigo-500/30">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
              <span>AI Video Clipper & Multi-Account Scheduler Engine</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
              Automated Content Pipeline & 20-Account Distribution
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              Transform long YouTube podcasts into viral vertical clips (9:16) with dynamic animated subtitles, AI active-speaker tracking, and scheduled publishing across 20 social channels.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setActiveTab('clipper')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition shadow-lg shadow-indigo-600/30"
            >
              <Video className="w-4 h-4" />
              <span>Create New Clip</span>
            </button>
            <button
              onClick={() => setActiveTab('scheduler')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition"
            >
              <Calendar className="w-4 h-4" />
              <span>Manage Schedules</span>
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-medium uppercase tracking-wider">Generated Clips</span>
            <div className="p-2 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
              <Video className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-bold text-slate-900 dark:text-white">{totalClips}</div>
            <div className="text-xs text-emerald-600 dark:text-emerald-400 flex items-center gap-1 mt-1 font-medium">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>{readyClips} Ready for Posting</span>
            </div>
          </div>
        </div>

        <div className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-medium uppercase tracking-wider">Social Accounts</span>
            <div className="p-2 rounded-lg bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-400">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-bold text-slate-900 dark:text-white">{connectedAccounts} / 20</div>
            <div className="text-xs text-indigo-600 dark:text-indigo-400 flex items-center gap-1 mt-1 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>YT, IG, TikTok, FB Reels</span>
            </div>
          </div>
        </div>

        <div className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-medium uppercase tracking-wider">Pending Schedules</span>
            <div className="p-2 rounded-lg bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-bold text-slate-900 dark:text-white">{pendingSchedules}</div>
            <div className="text-xs text-amber-600 dark:text-amber-400 flex items-center gap-1 mt-1 font-medium">
              <Zap className="w-3.5 h-3.5" />
              <span>Queued in Celery Worker</span>
            </div>
          </div>
        </div>

        <div className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-medium uppercase tracking-wider">Auto-Posted Total</span>
            <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400">
              <Share2 className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-bold text-slate-900 dark:text-white">{publishedSchedules}</div>
            <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-1 font-medium">
              <Activity className="w-3.5 h-3.5 text-emerald-500" />
              <span>100% On Time Rate</span>
            </div>
          </div>
        </div>

      </div>

      {/* Main Grid: Recent Viral Clips + Account Status Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Viral Clips Preview */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                <span>AI Detected Viral Clips</span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Extracted clips with calculated viral score, hook, and word timestamps
              </p>
            </div>

            <button
              onClick={() => setActiveTab('clipper')}
              className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
            >
              <span>View All / Process New</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {clips.map((clip) => (
              <div
                key={clip.id}
                onClick={() => {
                  onSelectClip(clip);
                  setActiveTab('clipper');
                }}
                className="group cursor-pointer rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 hover:border-indigo-500 dark:hover:border-indigo-500 transition-all shadow-xs hover:shadow-md flex flex-col justify-between space-y-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="px-2 py-0.5 text-[10px] font-bold rounded-md bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 uppercase">
                      Viral Score: {clip.viralScore}/100
                    </span>
                    <span className="text-[11px] font-mono text-slate-400">
                      {clip.duration}s • {clip.aspectRatio}
                    </span>
                  </div>

                  <h3 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-1">
                    {clip.clipTitle}
                  </h3>

                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mt-1 italic">
                    "{clip.hook}"
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500">
                  <span className="font-mono text-[11px] text-indigo-500">
                    {clip.captions.length} Subtitle Words
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-indigo-600 dark:text-indigo-400 group-hover:translate-x-1 transition-transform">
                    <span>Preview Canvas</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: 20 Accounts Status Quick Matrix */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Users className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                <span>20 Accounts Matrix</span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                YT Shorts, IG Reels, TikTok, FB Reels
              </p>
            </div>

            <button
              onClick={() => setActiveTab('accounts')}
              className="text-xs font-semibold text-purple-600 dark:text-purple-400 hover:underline"
            >
              Manage
            </button>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-3">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500 pb-2 border-b border-slate-100 dark:border-slate-800">
              <span>Account Handle</span>
              <span>Platform & Health</span>
            </div>

            <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
              {accounts.slice(0, 8).map((acc) => (
                <div
                  key={acc.id}
                  className="flex items-center justify-between text-xs p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <img src={acc.avatarUrl} alt={acc.accountName} className="w-7 h-7 rounded-full object-cover" />
                    <div>
                      <p className="font-semibold text-slate-800 dark:text-slate-200 line-clamp-1">{acc.accountName}</p>
                      <p className="text-[10px] text-slate-400 font-mono">{acc.handle}</p>
                    </div>
                  </div>

                  <div className="text-right space-y-0.5">
                    <span className={`px-2 py-0.5 text-[9px] font-bold uppercase rounded-full ${
                      acc.platform === 'youtube'
                        ? 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300'
                        : acc.platform === 'instagram'
                        ? 'bg-pink-100 text-pink-700 dark:bg-pink-950 dark:text-pink-300'
                        : acc.platform === 'tiktok'
                        ? 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200'
                        : 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300'
                    }`}>
                      {acc.platform}
                    </span>
                    <p className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400">
                      {acc.status === 'connected' ? '● Active' : '▲ Rate-limited'}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => setActiveTab('accounts')}
              className="w-full py-2 text-center text-xs font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/50 hover:bg-indigo-100 dark:hover:bg-indigo-900 rounded-lg transition"
            >
              View All 20 Connected Accounts →
            </button>
          </div>
        </div>

      </div>

      {/* Celery Background Queue Live Worker Status */}
      <div className="bg-slate-900 text-slate-100 rounded-xl p-5 border border-slate-800 font-mono text-xs space-y-3">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
            <span className="font-bold text-white uppercase tracking-wider">Celery Queue & APScheduler Runtime Monitor</span>
          </div>
          <span className="text-slate-400 text-[11px]">Worker PID: 20279 • Redis Host: localhost:6379</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
          <div className="bg-slate-950/80 p-3 rounded-lg border border-slate-800 space-y-1">
            <div className="text-slate-400 text-[11px]">Worker Queue #1</div>
            <div className="text-emerald-400 font-bold">video_processing_queue</div>
            <div className="text-[10px] text-slate-500">Status: Listening • MoviePy FFmpeg Ready</div>
          </div>
          <div className="bg-slate-950/80 p-3 rounded-lg border border-slate-800 space-y-1">
            <div className="text-slate-400 text-[11px]">Scheduler Daemon</div>
            <div className="text-indigo-400 font-bold">apscheduler_cron_engine</div>
            <div className="text-[10px] text-slate-500">Status: Active • Timezone UTC</div>
          </div>
          <div className="bg-slate-950/80 p-3 rounded-lg border border-slate-800 space-y-1">
            <div className="text-slate-400 text-[11px]">Social Uploader Pool</div>
            <div className="text-purple-400 font-bold">multi_account_publisher</div>
            <div className="text-[10px] text-slate-500">Status: Ready • Rate Limit Buffer: 180s</div>
          </div>
        </div>
      </div>

    </div>
  );
};
