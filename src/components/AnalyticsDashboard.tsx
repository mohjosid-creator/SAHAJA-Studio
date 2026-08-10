import React, { useState } from 'react';
import {
  TrendingUp,
  BarChart3,
  Flame,
  Award,
  Eye,
  Share2,
  ThumbsUp,
  Clock,
  Split,
  Sparkles,
  Zap,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Globe,
  Youtube,
  Instagram,
  Facebook
} from 'lucide-react';
import { ClipAnalytics, ABHookTest, PlatformType } from '../types';

export const AnalyticsDashboard: React.FC = () => {
  const [selectedTimeframe, setSelectedTimeframe] = useState<'7d' | '30d' | '90d'>('30d');

  // Mock Performance Data
  const mockAnalytics: ClipAnalytics[] = [
    {
      clipId: 'clip-101',
      clipTitle: 'The Unspoken Reality of AGI in 2027',
      totalViews: 1284000,
      totalLikes: 142000,
      totalShares: 38500,
      averageWatchTimeSec: 48,
      retentionRatePercent: 86.4,
      viralConversionScore: 96,
      platformPerformance: [
        { platform: 'youtube', views: 520000, engagementRate: 11.2 },
        { platform: 'tiktok', views: 480000, engagementRate: 14.8 },
        { platform: 'instagram', views: 210000, engagementRate: 9.4 },
        { platform: 'facebook', views: 74000, engagementRate: 6.8 },
      ]
    },
    {
      clipId: 'clip-102',
      clipTitle: 'The $100 Billion Chip Risk No One Saw Coming',
      totalViews: 940000,
      totalLikes: 89000,
      totalShares: 21000,
      averageWatchTimeSec: 42,
      retentionRatePercent: 79.2,
      viralConversionScore: 91,
      platformPerformance: [
        { platform: 'youtube', views: 390000, engagementRate: 10.1 },
        { platform: 'tiktok', views: 320000, engagementRate: 12.5 },
        { platform: 'instagram', views: 180000, engagementRate: 8.9 },
        { platform: 'facebook', views: 50000, engagementRate: 5.4 },
      ]
    },
    {
      clipId: 'clip-103',
      clipTitle: '3 Python Code Secrets Senior AI Engineers Use',
      totalViews: 710000,
      totalLikes: 74000,
      totalShares: 19500,
      averageWatchTimeSec: 36,
      retentionRatePercent: 82.1,
      viralConversionScore: 88,
      platformPerformance: [
        { platform: 'tiktok', views: 410000, engagementRate: 15.6 },
        { platform: 'youtube', views: 190000, engagementRate: 9.2 },
        { platform: 'instagram', views: 85000, engagementRate: 8.1 },
        { platform: 'facebook', views: 25000, engagementRate: 4.2 },
      ]
    }
  ];

  // Mock A/B Hook Tests
  const [abTests, setAbTests] = useState<ABHookTest[]>([
    {
      id: 'ab-1',
      clipId: 'clip-101',
      originalHook: 'Why everyone is WRONG about AGI timelines...',
      status: 'completed',
      variantHooks: [
        {
          id: 'v1',
          hookText: 'Why everyone is WRONG about AGI timelines in 2027!',
          targetPlatform: 'youtube',
          assignedAccountId: 'acc-yt-1',
          accountName: 'Tech Shorts Daily',
          views: 520000,
          retentionPercent: 88.5,
          isWinner: true,
        },
        {
          id: 'v2',
          hookText: 'Stop listening to AGI experts until you watch this.',
          targetPlatform: 'tiktok',
          assignedAccountId: 'acc-tt-11',
          accountName: 'AI Byte Size TikTok',
          views: 480000,
          retentionPercent: 84.1,
          isWinner: false,
        },
        {
          id: 'v3',
          hookText: 'The AGI timeline secret nobody is telling you.',
          targetPlatform: 'instagram',
          assignedAccountId: 'acc-ig-6',
          accountName: 'Viral Reel Digest',
          views: 210000,
          retentionPercent: 76.2,
          isWinner: false,
        }
      ]
    }
  ]);

  const totalNetworkViews = mockAnalytics.reduce((acc, item) => acc + item.totalViews, 0);
  const totalNetworkLikes = mockAnalytics.reduce((acc, item) => acc + item.totalLikes, 0);
  const totalNetworkShares = mockAnalytics.reduce((acc, item) => acc + item.totalShares, 0);

  const getPlatformIcon = (p: PlatformType) => {
    switch (p) {
      case 'youtube': return <Youtube className="w-4 h-4 text-red-500" />;
      case 'instagram': return <Instagram className="w-4 h-4 text-pink-500" />;
      case 'tiktok': return <Share2 className="w-4 h-4 text-slate-900 dark:text-white" />;
      case 'facebook': return <Facebook className="w-4 h-4 text-blue-600" />;
    }
  };

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            <span>Multi-Account Analytics & A/B Hook Experiment Center</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Real-time viral reach metrics, watch retention curves, and automated A/B hook variant testing across 20 channels
          </p>
        </div>

        <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 p-1.5 rounded-xl text-xs font-bold">
          {(['7d', '30d', '90d'] as const).map(time => (
            <button
              key={time}
              onClick={() => setSelectedTimeframe(time)}
              className={`px-3 py-1 rounded-lg transition ${
                selectedTimeframe === time
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Last {time}
            </button>
          ))}
        </div>
      </div>

      {/* Aggregate Stats Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 block mb-1">Total Cross-Platform Views</span>
            <span className="text-2xl font-extrabold text-slate-900 dark:text-white font-mono">
              {(totalNetworkViews / 1000000).toFixed(2)}M
            </span>
            <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold block mt-1">
              ↑ +34.2% vs last period
            </span>
          </div>
          <div className="p-3 bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 rounded-xl">
            <Eye className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 block mb-1">Total Network Engagement</span>
            <span className="text-2xl font-extrabold text-slate-900 dark:text-white font-mono">
              {(totalNetworkLikes / 1000).toFixed(1)}k
            </span>
            <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold block mt-1">
              ↑ +28.5% Likes & Comments
            </span>
          </div>
          <div className="p-3 bg-pink-50 dark:bg-pink-950 text-pink-600 dark:text-pink-400 rounded-xl">
            <ThumbsUp className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 block mb-1">Viral Shares & Reposts</span>
            <span className="text-2xl font-extrabold text-slate-900 dark:text-white font-mono">
              {(totalNetworkShares / 1000).toFixed(1)}k
            </span>
            <span className="text-[11px] text-purple-600 dark:text-purple-400 font-bold block mt-1">
              High Virality Quotient
            </span>
          </div>
          <div className="p-3 bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-400 rounded-xl">
            <Share2 className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 block mb-1">Avg 30s Retention Rate</span>
            <span className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 font-mono">
              82.5%
            </span>
            <span className="text-[11px] text-slate-400 block mt-1">
              Optimal &gt;75% Algorithm Boost
            </span>
          </div>
          <div className="p-3 bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 rounded-xl">
            <Flame className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* A/B Hook Experiment Testing Center */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Split className="w-5 h-5 text-indigo-500" />
              <span>A/B Hook Variant Experiment Results</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Testing 3 different opening 3-second hook headlines on identical video clips across different social channels
            </p>
          </div>

          <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 text-xs font-bold font-mono self-start sm:self-auto">
            ● Winning Variant Auto-Selected
          </span>
        </div>

        {abTests.map((test) => (
          <div key={test.id} className="space-y-4 bg-slate-50 dark:bg-slate-800/50 p-5 rounded-xl border border-slate-200 dark:border-slate-700">
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="font-bold text-indigo-600 dark:text-indigo-400">
                Clip #101: {test.originalHook}
              </span>
              <span className="px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-950 text-indigo-800 dark:text-indigo-300 font-bold uppercase">
                Experiment Status: {test.status}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {test.variantHooks.map((variant) => (
                <div
                  key={variant.id}
                  className={`p-4 rounded-xl border transition-all space-y-3 relative ${
                    variant.isWinner
                      ? 'bg-white dark:bg-slate-900 border-emerald-500 shadow-md ring-2 ring-emerald-500/30'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                  }`}
                >
                  {variant.isWinner && (
                    <div className="absolute -top-3 right-3 px-2.5 py-0.5 rounded-full bg-emerald-500 text-white font-extrabold text-[10px] flex items-center gap-1 shadow-sm">
                      <Award className="w-3 h-3" />
                      <span>WINNER (88.5% Retention)</span>
                    </div>
                  )}

                  <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-2">
                    {getPlatformIcon(variant.targetPlatform)}
                    <span className="font-bold text-xs text-slate-900 dark:text-white">{variant.accountName}</span>
                  </div>

                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200 italic">
                    "{variant.hookText}"
                  </p>

                  <div className="grid grid-cols-2 gap-2 text-[11px] font-mono pt-2 border-t border-slate-100 dark:border-slate-800">
                    <div>
                      <span className="text-slate-400 block uppercase">Views</span>
                      <span className="font-bold text-slate-900 dark:text-white">{(variant.views / 1000).toFixed(0)}k</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block uppercase">Retention</span>
                      <span className={`font-bold ${variant.isWinner ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-700 dark:text-slate-300'}`}>
                        {variant.retentionPercent}%
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Strategic Optimization Recommendations */}
      <div className="bg-gradient-to-r from-indigo-900 via-slate-900 to-indigo-950 rounded-2xl border border-indigo-800 p-6 space-y-5 text-white shadow-xl">
        <div className="flex items-center gap-2">
          <Lightbulb className="w-5 h-5 text-amber-400 animate-pulse" />
          <h2 className="text-base font-bold text-white">
            AI Performance Optimization & Peak Schedule Recommendations (v3.0)
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="bg-slate-900/80 p-4 rounded-xl border border-indigo-700/50 space-y-2">
            <div className="flex items-center gap-2 text-indigo-300 font-bold">
              <Clock className="w-4 h-4 text-indigo-400" />
              <span>Optimal Posting Windows</span>
            </div>
            <p className="text-slate-300 leading-relaxed">
              • <strong>YouTube Shorts:</strong> 17:00 - 19:00 UTC<br/>
              • <strong>TikTok:</strong> 19:30 - 21:30 UTC<br/>
              • <strong>Instagram Reels:</strong> 12:00 & 18:00 UTC<br/>
              • <strong>FB Reels:</strong> 08:00 & 15:00 UTC
            </p>
          </div>

          <div className="bg-slate-900/80 p-4 rounded-xl border border-indigo-700/50 space-y-2">
            <div className="flex items-center gap-2 text-indigo-300 font-bold">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span>Clip Length Sweet Spot</span>
            </div>
            <p className="text-slate-300 leading-relaxed">
              Clips between <strong>42s and 54s</strong> show a <strong>24% higher completion rate</strong> than clips under 30s because platforms award higher watch time points for longer completed videos.
            </p>
          </div>

          <div className="bg-slate-900/80 p-4 rounded-xl border border-indigo-700/50 space-y-2">
            <div className="flex items-center gap-2 text-indigo-300 font-bold">
              <Zap className="w-4 h-4 text-amber-400" />
              <span>Multi-Account Stagger Delay</span>
            </div>
            <p className="text-slate-300 leading-relaxed">
              Maintain a minimum of <strong>180 seconds delay</strong> between posts across different channels on the same IP to ensure 0% rate-limiting and shadowban protection.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};
