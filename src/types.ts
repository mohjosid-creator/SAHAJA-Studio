export type PlatformType = 'youtube' | 'instagram' | 'tiktok' | 'facebook';

export type ClipStatus = 'draft' | 'analyzing' | 'rendering' | 'ready' | 'scheduled' | 'posted' | 'failed';

export type ScheduleStatus = 'pending' | 'queued' | 'publishing' | 'published' | 'failed' | 'overridden';

export type ThemePreset =
  | 'sleek-interface'
  | 'bento-grid'
  | 'frosted-glass'
  | 'clean-minimalism'
  | 'high-density'
  | 'editorial-aesthetic'
  | 'elegant-dark'
  | 'geometric-balance'
  | 'professional-polish';

export interface CaptionWord {
  word: string;
  start: number; // in seconds
  end: number;   // in seconds
  highlight?: boolean;
}

export interface VideoClip {
  id: string;
  originalVideoUrl: string;
  originalTitle: string;
  clipTitle: string;
  hook: string;
  startTime: number; // seconds
  endTime: number;   // seconds
  duration: number;  // seconds
  viralScore: number; // 0 - 100
  reasoning: string;
  caption: string;
  suggestedHashtags: string[];
  aspectRatio: '9:16' | '16:9' | '1:1';
  speakerTracking: 'active-speaker' | 'center-crop' | 'dual-camera' | 'smart-zoom';
  captions: CaptionWord[];
  status: ClipStatus;
  thumbnailUrl?: string;
  videoPreviewUrl?: string;
  targetLanguage?: 'en' | 'id' | 'es' | 'ja' | 'de';
  watermarkText?: string;
  watermarkPosition?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'center';
  createdAt: string;
}

export interface ClipAnalytics {
  clipId: string;
  clipTitle: string;
  totalViews: number;
  totalLikes: number;
  totalShares: number;
  averageWatchTimeSec: number;
  retentionRatePercent: number;
  viralConversionScore: number;
  platformPerformance: {
    platform: PlatformType;
    views: number;
    engagementRate: number;
  }[];
}

export interface ABHookTest {
  id: string;
  clipId: string;
  originalHook: string;
  variantHooks: {
    id: string;
    hookText: string;
    targetPlatform: PlatformType;
    assignedAccountId: string;
    accountName: string;
    views: number;
    retentionPercent: number;
    isWinner?: boolean;
  }[];
  status: 'running' | 'completed';
}

export interface SocialAccount {
  id: string;
  accountNumber: number; // 1 to 20
  platform: PlatformType;
  accountName: string;
  handle: string;
  avatarUrl: string;
  followers: number;
  status: 'connected' | 'expired' | 'rate-limited' | 'error';
  lastPostTime?: string;
  dailyPostLimit: number;
  dailyPostedCount: number;
  oauthTokenExpiry: string;
  rateLimitDelaySec: number;
  category: string;
}

export interface PostSchedule {
  id: string;
  clipId: string;
  clipTitle: string;
  clipHook: string;
  accountId: string;
  accountName: string;
  platform: PlatformType;
  scheduledTime: string; // ISO date string
  timezone: string;
  customTitle: string;
  customCaption: string;
  customHashtags: string[];
  status: ScheduleStatus;
  postUrl?: string;
  retryCount: number;
  maxRetries: number;
  errorMessage?: string;
  isManualOverride: boolean;
  updatedAt: string;
}

export interface SystemSettings {
  appName: string;
  companyName: string;
  contactAddress: string;
  contactEmail: string;
  contactPhone: string;
  activeTheme: ThemePreset;
  rateLimitDelaySec: number;
  maxConcurrentRenderJobs: number;
  autoPostEnabled: boolean;
  geminiApiKeyConfigured: boolean;
  whisperApiConfigured: boolean;
  youtubeApiConfigured: boolean;
  metaGraphApiConfigured: boolean;
  tiktokApiConfigured: boolean;
}

export interface ManualApiSyncPayload {
  sourceType: 'youtube' | 'podcast_rss' | 'webhook' | 'custom_json';
  videoUrl?: string;
  transcriptText?: string;
  customMetadata?: Record<string, any>;
  autoSchedule?: boolean;
  targetAccountIds?: string[];
  publishTime?: string;
}

export interface SystemArchitectureNode {
  id: string;
  label: string;
  type: 'ingestion' | 'ai' | 'queue' | 'scheduler' | 'posting';
  description: string;
  tech: string;
  status: 'active' | 'idle' | 'warning';
}
