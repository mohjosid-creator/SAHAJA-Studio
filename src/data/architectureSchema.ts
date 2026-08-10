export const ARCHITECTURE_NODES = [
  {
    id: 'node-1',
    label: '1. Ingestion Layer',
    type: 'ingestion',
    description: 'YouTube URL / Audio File Ingestion & Whisper Transcription with Word Timestamps',
    tech: 'yt-dlp, Groq Whisper API, FastAPI',
    status: 'active',
  },
  {
    id: 'node-2',
    label: '2. AI Viral Clipper',
    type: 'ai',
    description: 'Gemini 3.6 Flash / LLM analyzes transcript for high-engagement viral moments',
    tech: 'Gemini 3.6 Flash / @google/genai, JSON Schema Enforcement',
    status: 'active',
  },
  {
    id: 'node-3',
    label: '3. Video Processing & Crop',
    type: 'queue',
    description: '16:9 to 9:16 Smart Speaker Crop, Face Tracking & Animated Burnt Captions',
    tech: 'MoviePy, FFmpeg, OpenCV Face Detection',
    status: 'active',
  },
  {
    id: 'node-4',
    label: '4. Celery Queue & Scheduler',
    type: 'scheduler',
    description: 'APScheduler & Redis Queue manages posting schedules for 20 accounts with rate limit protection',
    tech: 'Celery, Redis, PostgreSQL, APScheduler',
    status: 'active',
  },
  {
    id: 'node-5',
    label: '5. Multi-Platform Uploader',
    type: 'posting',
    description: 'Auto-Posts to YouTube Shorts, IG Reels, TikTok, and Facebook Reels with safe token refresh',
    tech: 'YouTube Data API v3, Meta Graph API v20, TikTok Posting API',
    status: 'active',
  },
];

export const POSTGRES_SQL_SCHEMA = `-- ==============================================================================
# POSTGRESQL / SQLALCHEMY DATABASE SCHEMA FOR AUTOCLIP PRO
# Author: Lead AI Engineer @ Asiacomptech (2027)
# ==============================================================================

CREATE TABLE accounts (
    id VARCHAR(64) PRIMARY KEY,
    account_number INT UNIQUE NOT NULL,
    platform VARCHAR(32) NOT NULL, -- 'youtube', 'instagram', 'tiktok', 'facebook'
    account_name VARCHAR(128) NOT NULL,
    handle VARCHAR(128) NOT NULL,
    avatar_url TEXT,
    followers_count INT DEFAULT 0,
    status VARCHAR(32) DEFAULT 'connected', -- 'connected', 'expired', 'rate-limited'
    oauth_access_token TEXT NOT NULL,
    oauth_refresh_token TEXT,
    oauth_token_expiry TIMESTAMP WITH TIME ZONE,
    daily_post_limit INT DEFAULT 5,
    daily_posted_count INT DEFAULT 0,
    rate_limit_delay_sec INT DEFAULT 180,
    category VARCHAR(64),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE video_sources (
    id VARCHAR(64) PRIMARY KEY,
    source_url TEXT NOT NULL,
    title VARCHAR(255) NOT NULL,
    duration_seconds INT,
    raw_transcript_json JSONB,
    status VARCHAR(32) DEFAULT 'transcribed',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE video_clips (
    id VARCHAR(64) PRIMARY KEY,
    source_id VARCHAR(64) REFERENCES video_sources(id) ON DELETE CASCADE,
    clip_title VARCHAR(255) NOT NULL,
    hook_text TEXT NOT NULL,
    start_time_sec NUMERIC(10,2) NOT NULL,
    end_time_sec NUMERIC(10,2) NOT NULL,
    duration_sec NUMERIC(10,2) NOT NULL,
    viral_score INT CHECK (viral_score BETWEEN 0 AND 100),
    ai_reasoning TEXT,
    suggested_caption TEXT,
    hashtags_json JSONB,
    speaker_tracking_mode VARCHAR(32) DEFAULT 'active-speaker',
    rendered_mp4_path TEXT,
    status VARCHAR(32) DEFAULT 'ready',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE schedules (
    id VARCHAR(64) PRIMARY KEY,
    clip_id VARCHAR(64) REFERENCES video_clips(id) ON DELETE CASCADE,
    account_id VARCHAR(64) REFERENCES accounts(id) ON DELETE CASCADE,
    scheduled_time TIMESTAMP WITH TIME ZONE NOT NULL,
    timezone VARCHAR(64) DEFAULT 'UTC',
    custom_title VARCHAR(255),
    custom_caption TEXT,
    custom_hashtags JSONB,
    status VARCHAR(32) DEFAULT 'pending', -- 'pending', 'queued', 'published', 'failed'
    post_url TEXT,
    retry_count INT DEFAULT 0,
    max_retries INT DEFAULT 3,
    error_message TEXT,
    is_manual_override BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE posting_logs (
    id SERIAL PRIMARY KEY,
    schedule_id VARCHAR(64) REFERENCES schedules(id),
    account_id VARCHAR(64) REFERENCES accounts(id),
    action VARCHAR(64) NOT NULL,
    response_payload JSONB,
    executed_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_schedules_scheduled_time ON schedules(scheduled_time, status);
CREATE INDEX idx_accounts_platform ON accounts(platform, status);
`;

export const AI_INTERNAL_PROMPT_TEMPLATE = `SYSTEM INSTRUCTION FOR VIRAL CLIP DETECTION:
You are an expert Social Media Growth Director specializing in YouTube Shorts, TikTok, and Instagram Reels.
Your objective is to extract high-engagement, viral-worthy clips from long podcast/video transcripts.

JSON OUTPUT REQUIREMENTS (STRICT):
{
  "source_summary": "Brief 2-sentence summary of the original video",
  "clips": [
    {
      "start_time": 142.0,
      "end_time": 198.0,
      "duration": 56.0,
      "title": "The Unspoken Reality of AGI in 2027",
      "hook": "Why everyone is WRONG about AGI timelines...",
      "viral_score": 98,
      "reasoning": "Counter-intuitive claim in first 3s, high curiosity gap",
      "suggested_caption": "Why everyone is WRONG about AGI timelines...",
      "hashtags": ["#AI", "#OpenAI", "#SamAltman", "#Shorts"],
      "active_speaker_segment": "speaker_1"
    }
  ]
}

EVALUATION CRITERIA FOR VIRAL SCORE (0-100):
1. Hook Strength (0-30 pts): Does the first 3 seconds grab attention or make a bold statement?
2. Information Value / Emotion (0-30 pts): Is it inspiring, controversial, funny, or actionable?
3. Standalone Value (0-20 pts): Does the clip make total sense without watching the full 2-hour video?
4. Pacing & Punchline (0-20 pts): Does it end with a strong resolution or memorable closing line?
`;
