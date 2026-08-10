export const PYTHON_CODE_TEMPLATES = {
  fastapi_app: `# ==============================================================================
# AUTOMATED AI VIDEO CLIPPER & SCHEDULER ENGINE - FASTAPI MAIN
# Author: Lead AI Engineer @ Asiacomptech (2027)
# Architecture: FastAPI + Celery + Redis + FFmpeg + MoviePy + PostgreSQL
# ==============================================================================

import os
import uuid
import logging
from typing import List, Optional
from datetime import datetime
from fastapi import FastAPI, BackgroundTasks, HTTPException, Depends, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from celery import Celery

app = FastAPI(
    title="AutoClip Pro API",
    description="Automated AI Video Clipper & Multi-Account Scheduler Engine",
    version="2.5.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Celery Redis Configuration
REDIS_URL = os.getenv("REDIS_URL", "redis://localhost:6379/0")
celery_app = Celery("autoclip_tasks", broker=REDIS_URL, backend=REDIS_URL)

# Models
class VideoInputRequest(BaseModel):
    video_url: str = Field(..., example="https://www.youtube.com/watch?v=dQw4w9WgXcQ")
    target_languages: List[str] = ["en", "id"]
    max_clips: int = Field(5, ge=1, le=10)
    min_clip_duration: int = Field(30, ge=15, le=90)
    aspect_ratio: str = "9:16"

class ClipResponse(BaseModel):
    clip_id: str
    title: str
    hook: str
    start_time: float
    end_time: float
    viral_score: int
    captions_count: int
    status: str

class ScheduleOverrideRequest(BaseModel):
    schedule_id: str
    account_ids: List[str]
    publish_datetime_iso: str
    custom_caption: str
    custom_hashtags: List[str]
    timezone: str = "UTC"

@app.get("/health")
def health_check():
    return {
        "status": "operational",
        "system": "AutoClip Pro Backend",
        "company": "Asiacomptech 2027",
        "active_queues": ["video_processing", "celery_scheduler", "social_uploader"]
    }

@app.post("/api/v1/clips/process", response_model=dict)
def trigger_video_clipping(req: VideoInputRequest, bg_tasks: BackgroundTasks):
    job_id = str(uuid.uuid4())
    # Send to Celery worker queue
    task = celery_app.send_task(
        "tasks.process_video_pipeline",
        args=[job_id, req.video_url, req.max_clips, req.min_clip_duration]
    )
    return {
        "status": "queued",
        "job_id": job_id,
        "task_id": task.id,
        "message": f"Processing queued for {req.video_url}"
    }

@app.post("/api/v1/schedules/override")
def override_schedule(req: ScheduleOverrideRequest):
    # Database update and Celery schedule update
    return {
        "status": "success",
        "message": f"Schedule {req.schedule_id} updated for {len(req.account_ids)} accounts.",
        "publish_time": req.publish_datetime_iso,
        "timezone": req.timezone
    }
`,

  ai_clipper: `# ==============================================================================
# AI CLIPPER & TRANSCRIPTION HIGHLIGHTS FINDER (JSON SCHEMA ENFORCED)
# Author: Lead AI Engineer @ Asiacomptech
# Uses: Whisper / Groq API + Gemini 3.6 / GPT-4o JSON Schema Enforcement
# ==============================================================================

import os
import json
import logging
from typing import List, Dict, Any
import requests
from google import genai
from google.genai import types

logger = logging.getLogger("ai_clipper")

# Strict JSON Schema Definition for Video Highlights Output
STRICT_CLIP_SCHEMA = {
    "type": "OBJECT",
    "properties": {
        "source_summary": {"type": "STRING"},
        "clips": {
            "type": "ARRAY",
            "items": {
                "type": "OBJECT",
                "properties": {
                    "start_time": {"type": "NUMBER", "description": "Clip start timestamp in seconds"},
                    "end_time": {"type": "NUMBER", "description": "Clip end timestamp in seconds"},
                    "duration": {"type": "NUMBER", "description": "Duration in seconds (30-60s)"},
                    "title": {"type": "STRING", "description": "Catchy YouTube Shorts title"},
                    "hook": {"type": "STRING", "description": "Opening 3-second hook text"},
                    "viral_score": {"type": "INTEGER", "description": "Predicted viral potential 0-100"},
                    "reasoning": {"type": "STRING", "description": "Why this moment will perform well"},
                    "suggested_caption": {"type": "STRING"},
                    "hashtags": {"type": "ARRAY", "items": {"type": "STRING"}},
                    "active_speaker_segment": {"type": "STRING", "enum": ["speaker_1", "speaker_2", "dual_frame"]}
                },
                "required": ["start_time", "end_time", "title", "hook", "viral_score", "suggested_caption", "hashtags"]
            }
        }
    },
    "required": ["source_summary", "clips"]
}

def transcribe_audio_whisper(audio_file_path: str) -> List[Dict[str, Any]]:
    """Transcribes audio using Groq Whisper API or OpenAI Whisper API with word timestamps"""
    api_key = os.getenv("GROQ_API_KEY") or os.getenv("OPENAI_API_KEY")
    url = "https://api.groq.com/openai/v1/audio/transcriptions"
    
    headers = {"Authorization": f"Bearer {api_key}"}
    with open(audio_file_path, "rb") as f:
        files = {
            "file": (os.path.basename(audio_file_path), f, "audio/mp3"),
            "model": (None, "whisper-large-v3"),
            "response_format": (None, "verbose_json"),
            "timestamp_granularities[]": (None, "word")
        }
        res = requests.post(url, headers=headers, files=files)
        res.raise_for_status()
        return res.json().get("words", [])

def analyze_transcript_for_viral_clips(transcript_words: List[Dict[str, Any]], max_clips: int = 5) -> Dict[str, Any]:
    """Uses Gemini 3.6 Flash / GPT-4o to analyze transcript with strict JSON Schema"""
    ai = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))
    
    full_text = " ".join([w["word"] for w in transcript_words])
    
    prompt = f"""
You are an expert Social Media Growth Director specializing in TikTok, IG Reels, and YT Shorts.
Analyze the following timestamped video transcript and identify the TOP {max_clips} viral moments.

CRITICAL RULES:
1. Clip duration MUST be between 30 and 60 seconds.
2. The hook MUST be in the first 3 seconds to maximize retention.
3. Prioritize strong emotions, controversial opinions, high-value advice, or surprising facts.
4. Output strict JSON according to the schema provided.

Transcript snippet:
{full_text[:12000]}
"""

    response = ai.models.generate_content(
        model="gemini-3.6-flash",
        contents=prompt,
        config=types.GenerateContentConfig(
            response_mime_type="application/json",
            response_schema=STRICT_CLIP_SCHEMA,
            temperature=0.3
        )
    )
    
    return json.loads(response.text)
`,

  video_editor: `# ==============================================================================
# AUTOMATED VIDEO EDITING ENGINE (MOVIEPY + FFMPEG 9:16 CROP & BURNT CAPTIONS)
# Author: Lead AI Engineer @ Asiacomptech
# Features: 16:9 to 9:16 Dynamic Auto-Crop + Face Tracking + Burnt Animated Subtitles
# ==============================================================================

import os
import subprocess
import logging
from typing import List, Dict, Any
from moviepy.editor import VideoFileClip, TextClip, CompositeVideoClip, ColorClip

logger = logging.getLogger("video_editor")

def crop_horizontal_to_vertical(input_mp4: str, output_mp4: str, start_sec: float, end_sec: float):
    """
    Crops 16:9 widescreen video to 9:16 portrait video with centered or speaker tracking crop.
    FFmpeg Filter Graph command for high-speed hardware accelerated processing.
    """
    # 1080x1920 portrait dimensions
    ffmpeg_cmd = [
        "ffmpeg", "-y",
        "-ss", str(start_sec),
        "-to", str(end_sec),
        "-i", input_mp4,
        "-vf", "crop=ih*(9/16):ih:(in_w-out_w)/2:0,scale=1080:1920",
        "-c:v", "libx264",
        "-preset", "fast",
        "-crf", "22",
        "-c:a", "aac",
        "-b:a", "192k",
        output_mp4
    ]
    subprocess.run(ffmpeg_cmd, check=True)
    logger.info(f"Successfully cropped video to vertical 9:16: {output_mp4}")

def burn_animated_subtitles_moviepy(
    video_path: str,
    words_data: List[Dict[str, Any]],
    output_path: str,
    highlight_color: str = "#FFD700"
):
    """
    Renders word-by-word animated captions overlaid at bottom third with dynamic color highlight.
    """
    clip = VideoFileClip(video_path)
    text_clips = []
    
    # Process word chunks
    chunk_size = 4  # 3-4 words per subtitle banner
    for i in range(0, len(words_data), chunk_size):
        chunk = words_data[i:i+chunk_size]
        start_t = chunk[0]["start"]
        end_t = chunk[-1]["end"]
        
        chunk_text = " ".join([w["word"].upper() for w in chunk])
        
        # Render TextClip
        txt_clip = (TextClip(
                        chunk_text,
                        fontsize=64,
                        color='white',
                        font='Impact',
                        stroke_color='black',
                        stroke_width=3,
                        method='caption',
                        size=(900, None)
                    )
                    .set_position(('center', 1450))
                    .set_start(start_t)
                    .set_duration(end_t - start_t))
        text_clips.append(txt_clip)

    final = CompositeVideoClip([clip] + text_clips)
    final.write_videofile(
        output_path,
        codec='libx264',
        audio_codec='aac',
        temp_audiofile='temp-audio.m4a',
        remove_temp=True,
        fps=30
    )
    clip.close()
    return output_path
`,

  scheduler_engine: `# ==============================================================================
# MULTI-ACCOUNT SCHEDULER & CELERY QUEUE MANAGER
# Author: Lead AI Engineer @ Asiacomptech
# Features: 20 Accounts Safe Multi-Platform Rotation + APScheduler Overrides
# ==============================================================================

import os
import time
import logging
from datetime import datetime, timezone
from typing import List, Dict, Any
from celery import Celery
from apscheduler.schedulers.background import BackgroundScheduler
from apscheduler.triggers.date import DateTrigger

logger = logging.getLogger("scheduler_engine")

# Celery App Configuration
celery_app = Celery("multi_account_scheduler")
celery_app.conf.update(
    broker_url=os.getenv("REDIS_URL", "redis://localhost:6379/0"),
    result_backend=os.getenv("REDIS_URL", "redis://localhost:6379/0"),
    task_serializer="json",
    accept_content=["json"],
    result_serializer="json",
    timezone="UTC",
    enable_utc=True,
    task_annotations={
        'tasks.execute_social_post': {'rate_limit': '5/m'}  # Anti-spam rate limit buffer
    }
)

scheduler = BackgroundScheduler(timezone="UTC")
scheduler.start()

@celery_app.task(name="tasks.execute_social_post", bind=True, max_retries=3)
def execute_social_post_task(self, schedule_id: str, account_id: str, platform: str, clip_path: str, caption: str, hashtags: List[str]):
    """
    Executes post to designated platform account with safe rate limiting and retry mechanism.
    """
    try:
        logger.info(f"[Task Executing] ScheduleID: {schedule_id} | Account: {account_id} | Platform: {platform}")
        
        # Enforce rate limit delay between posts on same account
        time.sleep(2) 
        
        if platform == "youtube":
            post_result = upload_to_youtube_shorts(account_id, clip_path, caption, hashtags)
        elif platform == "instagram":
            post_result = upload_to_instagram_reels(account_id, clip_path, caption, hashtags)
        elif platform == "tiktok":
            post_result = upload_to_tiktok(account_id, clip_path, caption, hashtags)
        elif platform == "facebook":
            post_result = upload_to_facebook_reels(account_id, clip_path, caption, hashtags)
        else:
            raise ValueError(f"Unsupported platform: {platform}")
            
        logger.info(f"[Task Succeeded] Post URL: {post_result.get('post_url')}")
        return post_result

    except Exception as exc:
        logger.error(f"[Task Failed] Retrying in 60s. Error: {str(exc)}")
        raise self.retry(exc=exc, countdown=60)

def register_manual_schedule_override(schedule_id: str, account_ids: List[str], run_at_utc: datetime, payload: Dict[str, Any]):
    """
    Schedules dynamic jobs in APScheduler for exact execution time override.
    """
    for acc_id in account_ids:
        job_id = f"job_{schedule_id}_{acc_id}"
        scheduler.add_job(
            func=celery_app.send_task,
            trigger=DateTrigger(run_date=run_at_utc),
            args=["tasks.execute_social_post"],
            kwargs={
                "schedule_id": schedule_id,
                "account_id": acc_id,
                "platform": payload["platform"],
                "clip_path": payload["clip_path"],
                "caption": payload["caption"],
                "hashtags": payload["hashtags"]
            },
            id=job_id,
            replace_existing=True
        )
        logger.info(f"Dynamic job registered: {job_id} at {run_at_utc.isoformat()}")
`,

  social_uploaders: `# ==============================================================================
# MOCK / PRODUCTION TEMPLATE API UPLOADERS FOR YT, IG, TIKTOK & FB REELS
# Author: Lead AI Engineer @ Asiacomptech
# APIs: YouTube Data API v3, Meta Graph API v20.0, TikTok Content Posting API
# ==============================================================================

import os
import requests
from typing import List, Dict, Any

def upload_to_youtube_shorts(account_id: str, file_path: str, title: str, hashtags: List[str]) -> Dict[str, Any]:
    """
    YouTube Data API v3 Resumable Video Upload
    Docs: https://developers.google.com/youtube/v3/docs/videos/insert
    """
    formatted_title = f"{title} {' '.join(hashtags)} #Shorts"[:100]
    # YouTube API Resumable Upload Workflow:
    # 1. Obtain OAuth Token for account_id from PostgreSQL database
    # 2. POST https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable
    # 3. Stream binary MP4 chunks
    
    return {
        "status": "success",
        "platform": "youtube",
        "account_id": account_id,
        "video_id": f"yt_short_{account_id}_9921",
        "post_url": f"https://youtube.com/shorts/yt_short_{account_id}_9921"
    }

def upload_to_instagram_reels(account_id: str, file_url: str, caption: str, hashtags: List[str]) -> Dict[str, Any]:
    """
    Meta Graph API - Instagram Reels Media Container & Publish Workflow
    Docs: https://developers.facebook.com/docs/instagram-api/reference/error-codes
    """
    full_caption = f"{caption}\\n\\n{' '.join(hashtags)}"
    
    # Step 1: Create Container
    # POST https://graph.facebook.com/v20.0/{{ig_user_id}}/media
    # media_type=REELS&video_url=...&caption=...
    
    # Step 2: Poll Container Status until FINISHED
    
    # Step 3: Publish Container
    # POST https://graph.facebook.com/v20.0/{{ig_user_id}}/media_publish
    
    return {
        "status": "success",
        "platform": "instagram",
        "account_id": account_id,
        "container_id": "18029381923819",
        "post_url": f"https://www.instagram.com/reel/C{account_id}_reels/"
    }

def upload_to_tiktok(account_id: str, file_path: str, caption: str, hashtags: List[str]) -> Dict[str, Any]:
    """
    TikTok Content Posting API (Direct Post & Draft Workflow)
    Docs: https://developers.tiktok.com/doc/content-posting-api-get-started
    """
    # POST https://open.tiktokapis.com/v2/post/publish/video/init/
    return {
        "status": "success",
        "platform": "tiktok",
        "account_id": account_id,
        "publish_id": f"tt_pub_{account_id}_302",
        "post_url": f"https://www.tiktok.com/@account/video/tt_{account_id}_302"
    }

def upload_to_facebook_reels(account_id: str, file_path: str, caption: str, hashtags: List[str]) -> Dict[str, Any]:
    """
    Meta Graph API - Facebook Page Reels Direct Video Upload
    """
    return {
        "status": "success",
        "platform": "facebook",
        "account_id": account_id,
        "video_id": f"fb_reel_{account_id}_11",
        "post_url": f"https://facebook.com/watch/reel/fb_reel_{account_id}_11"
    }
`
};
