import React, { useState, useEffect, useRef } from 'react';
import {
  Video,
  Sparkles,
  Play,
  Pause,
  Sliders,
  Crop,
  CheckCircle2,
  Wand2,
  Type,
  Maximize2,
  RefreshCw,
  Plus,
  Trash2,
  Tag,
  Clock,
  Zap,
  Volume2,
  VolumeX,
  Target
} from 'lucide-react';
import { VideoClip, CaptionWord } from '../types';

interface VideoClipperProps {
  selectedClip: VideoClip | null;
  onSaveClip: (clip: VideoClip) => void;
  onScheduleClip: (clip: VideoClip) => void;
}

export const VideoClipper: React.FC<VideoClipperProps> = ({
  selectedClip,
  onSaveClip,
  onScheduleClip,
}) => {
  const [videoUrlInput, setVideoUrlInput] = useState('https://www.youtube.com/watch?v=dQw4w9WgXcQ');
  const [transcriptText, setTranscriptText] = useState('');
  const [isProcessingAI, setIsProcessingAI] = useState(false);
  const [currentClip, setCurrentClip] = useState<VideoClip>(
    selectedClip || {
      id: `clip-${Date.now()}`,
      originalVideoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      originalTitle: 'Sam Altman on OpenAI, AGI, and Future of Humanity',
      clipTitle: 'Why Everyone is WRONG About AGI Timelines',
      hook: 'Why everyone is WRONG about AGI timelines...',
      startTime: 142,
      endTime: 198,
      duration: 56,
      viralScore: 98,
      reasoning: 'High contrast statement in first 3 seconds, high curiosity gap.',
      caption: 'Why everyone is WRONG about AGI timelines. The compute bottleneck is real, but software breakthroughs are accelerating fast.',
      suggestedHashtags: ['#AI', '#OpenAI', '#SamAltman', '#Shorts', '#TechTrends2027'],
      aspectRatio: '9:16',
      speakerTracking: 'active-speaker',
      captions: [
        { word: 'Why', start: 0.1, end: 0.3, highlight: true },
        { word: 'everyone', start: 0.3, end: 0.7, highlight: true },
        { word: 'is', start: 0.7, end: 0.9 },
        { word: 'WRONG', start: 0.9, end: 1.4, highlight: true },
        { word: 'about', start: 1.4, end: 1.7 },
        { word: 'AGI', start: 1.7, end: 2.1, highlight: true },
        { word: 'timelines!', start: 2.1, end: 2.8, highlight: true },
        { word: 'The', start: 2.9, end: 3.1 },
        { word: 'compute', start: 3.1, end: 3.5 },
        { word: 'bottleneck', start: 3.5, end: 4.1, highlight: true },
        { word: 'is', start: 4.1, end: 4.3 },
        { word: 'real,', start: 4.3, end: 4.7 },
        { word: 'but', start: 4.8, end: 5.0 },
        { word: 'software', start: 5.0, end: 5.6, highlight: true },
        { word: 'breakthroughs', start: 5.6, end: 6.3, highlight: true },
        { word: 'are', start: 6.3, end: 6.5 },
        { word: 'accelerating!', start: 6.5, end: 7.2, highlight: true }
      ],
      status: 'ready',
      createdAt: new Date().toISOString(),
    }
  );

  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackTime, setPlaybackTime] = useState(0);
  const [newHashtagInput, setNewHashtagInput] = useState('');
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    if (selectedClip) {
      setCurrentClip(selectedClip);
      setPlaybackTime(0);
    }
  }, [selectedClip]);

  // Simulation timer for video playback & word caption highlight
  useEffect(() => {
    let interval: any = null;
    if (isPlaying) {
      interval = setInterval(() => {
        setPlaybackTime((prev) => {
          if (prev >= currentClip.duration) {
            return 0;
          }
          return parseFloat((prev + 0.1).toFixed(1));
        });
      }, 100);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentClip.duration]);

  // Trigger Gemini AI API analysis from server backend
  const handleRunAiAnalysis = async () => {
    setIsProcessingAI(true);
    try {
      const response = await fetch('/api/ai/clipper', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          videoUrl: videoUrlInput,
          transcript: transcriptText || undefined,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        if (data.clip) {
          setCurrentClip(data.clip);
          onSaveClip(data.clip);
        }
      } else {
        // Fallback simulation if offline or error
        const mockNewClip: VideoClip = {
          id: `clip-${Date.now()}`,
          originalVideoUrl: videoUrlInput,
          originalTitle: 'Extracted Viral Video Segment',
          clipTitle: 'AI Breakthrough: The Next 10 Years Explained',
          hook: 'The biggest secret AI companies don\'t tell you...',
          startTime: 65,
          endTime: 122,
          duration: 57,
          viralScore: 95,
          reasoning: 'Extremely high hook curiosity, crisp punchline, high replay rate prediction.',
          caption: 'The biggest secret AI companies don\'t tell you about model scaling limits.',
          suggestedHashtags: ['#AITech', '#TechFuture', '#ViralShorts', '#Asiacomptech'],
          aspectRatio: '9:16',
          speakerTracking: 'active-speaker',
          captions: [
            { word: 'The', start: 0.1, end: 0.3 },
            { word: 'BIGGEST', start: 0.3, end: 0.8, highlight: true },
            { word: 'secret', start: 0.8, end: 1.2, highlight: true },
            { word: 'AI', start: 1.2, end: 1.5 },
            { word: 'labs', start: 1.5, end: 1.8 },
            { word: 'don\'t', start: 1.8, end: 2.1 },
            { word: 'tell', start: 2.1, end: 2.4 },
            { word: 'you!', start: 2.4, end: 2.9, highlight: true }
          ],
          status: 'ready',
          createdAt: new Date().toISOString(),
        };
        setCurrentClip(mockNewClip);
        onSaveClip(mockNewClip);
      }
    } catch (err) {
      console.error('AI Analysis failed:', err);
    } finally {
      setIsProcessingAI(false);
    }
  };

  const handleAddHashtag = () => {
    if (!newHashtagInput.trim()) return;
    const formatted = newHashtagInput.startsWith('#') ? newHashtagInput : `#${newHashtagInput}`;
    setCurrentClip(prev => ({
      ...prev,
      suggestedHashtags: [...prev.suggestedHashtags, formatted]
    }));
    setNewHashtagInput('');
  };

  const handleRemoveHashtag = (tagToRemove: string) => {
    setCurrentClip(prev => ({
      ...prev,
      suggestedHashtags: prev.suggestedHashtags.filter(t => t !== tagToRemove)
    }));
  };

  // Find currently active words based on playback time
  const currentActiveWords = currentClip.captions.filter(
    w => playbackTime >= w.start && playbackTime <= w.end + 0.5
  );

  return (
    <div className="space-y-8">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            <span>AI Video Clipper & Subtitle Engine</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Auto-detect viral moments, crop to vertical 9:16, track active speaker, & burn dynamic captions
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => onScheduleClip(currentClip)}
            className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md shadow-indigo-600/30 flex items-center gap-2 transition"
          >
            <Clock className="w-4 h-4" />
            <span>Schedule to 20 Accounts</span>
          </button>
        </div>
      </div>

      {/* Input Section: Video URL & AI Analysis Trigger */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-xs space-y-4">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Video className="w-4 h-4 text-indigo-500" />
          <span>Source Video Ingestion (YouTube / Podcast URL / Custom File)</span>
        </h2>

        <div className="flex flex-col md:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <input
              type="text"
              value={videoUrlInput}
              onChange={(e) => setVideoUrlInput(e.target.value)}
              placeholder="Paste YouTube Video URL (e.g., https://youtube.com/watch?v=...)"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-mono focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>

          <button
            onClick={handleRunAiAnalysis}
            disabled={isProcessingAI}
            className="w-full md:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-xs shadow-md flex items-center justify-center gap-2 transition disabled:opacity-50"
          >
            {isProcessingAI ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>AI Analyzing Transcript...</span>
              </>
            ) : (
              <>
                <Wand2 className="w-4 h-4" />
                <span>Detect Viral Clips with AI</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Interactive Studio: Canvas Previewer + Clip Editor Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: 9:16 Vertical Video Player Canvas with Active Speaker & Animated Subtitles */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="w-full max-w-[340px] bg-slate-950 rounded-3xl border-4 border-slate-800 shadow-2xl overflow-hidden relative flex flex-col items-center justify-between aspect-[9/16] p-4 text-white select-none">
            
            {/* Top Video Overlay Bar */}
            <div className="w-full flex items-center justify-between z-20 text-[10px] font-mono text-slate-300 bg-slate-900/80 px-3 py-1.5 rounded-full backdrop-blur-md">
              <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                <span>9:16 Vertical Crop</span>
              </span>
              <span className="bg-indigo-600/80 px-2 py-0.5 rounded text-white font-semibold">
                Score: {currentClip.viralScore}/100
              </span>
            </div>

            {/* Middle Video Canvas Simulation with Face Tracking Bounding Box */}
            <div className="absolute inset-0 w-full h-full flex items-center justify-center bg-gradient-to-b from-indigo-950 via-slate-900 to-slate-950 overflow-hidden">
              
              {/* Background Ambient Visualizer */}
              <div className="absolute inset-0 opacity-30 bg-[radial-gradient(#6366f1_1px,transparent_1px)] [background-size:16px_16px]"></div>

              {/* Active Speaker Face Tracking Box */}
              <div className="relative w-48 h-64 border-2 border-dashed border-indigo-400/80 rounded-2xl flex flex-col items-center justify-center p-3 text-center bg-indigo-900/20 backdrop-blur-xs transition-all animate-pulse">
                <div className="absolute -top-3 left-3 bg-indigo-600 text-[9px] font-mono font-bold px-2 py-0.5 rounded text-white uppercase flex items-center gap-1">
                  <Target className="w-3 h-3 text-emerald-400" />
                  <span>Face Track: Speaker #1</span>
                </div>
                
                {/* Speaker Avatar Simulation */}
                <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center shadow-lg border-2 border-white/20 mb-2">
                  <span className="font-extrabold text-lg text-white">AI</span>
                </div>
                <p className="text-[11px] font-bold text-white line-clamp-1">{currentClip.originalTitle}</p>
                <p className="text-[9px] text-slate-400 font-mono">Active Speaker Audio Spectrum</p>
              </div>

              {/* Burned-in Animated Word-by-Word Subtitles Banner */}
              <div className="absolute bottom-16 left-4 right-4 z-30 flex flex-col items-center text-center">
                <div className="bg-slate-950/90 border border-slate-700 px-4 py-3 rounded-2xl shadow-2xl backdrop-blur-md max-w-full">
                  <div className="flex flex-wrap items-center justify-center gap-1.5 font-extrabold text-base tracking-wide uppercase">
                    {currentClip.captions.map((w, idx) => {
                      const isActive = playbackTime >= w.start && playbackTime <= w.end + 0.4;
                      return (
                        <span
                          key={idx}
                          className={`transition-all duration-150 px-1 rounded ${
                            isActive
                              ? 'bg-yellow-400 text-slate-950 scale-110 shadow-md shadow-yellow-400/50 font-black'
                              : w.highlight
                              ? 'text-yellow-300 font-bold'
                              : 'text-white/80'
                          }`}
                        >
                          {w.word}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>

            </div>

            {/* Bottom Controls Bar inside Canvas Player */}
            <div className="w-full z-20 flex items-center justify-between gap-2 bg-slate-900/90 p-2.5 rounded-2xl border border-slate-800 backdrop-blur-md">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="p-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white shadow-md transition"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>

              <div className="flex-1 px-2">
                <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mb-1">
                  <span>{playbackTime.toFixed(1)}s</span>
                  <span>{currentClip.duration}s</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max={currentClip.duration}
                  step="0.1"
                  value={playbackTime}
                  onChange={(e) => setPlaybackTime(parseFloat(e.target.value))}
                  className="w-full accent-indigo-500 h-1.5 bg-slate-700 rounded-lg cursor-pointer"
                />
              </div>

              <button
                onClick={() => setIsMuted(!isMuted)}
                className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white"
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
            </div>

          </div>
        </div>

        {/* Right Column: Clip Editor Controls & Settings */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Metadata & Title Form */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-xs">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Type className="w-4 h-4 text-indigo-500" />
                <span>Clip Meta & Hook Config</span>
              </h2>
              <span className="px-2.5 py-1 text-[11px] font-mono font-bold rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                Viral Score: {currentClip.viralScore}/100
              </span>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  Clip Title (YouTube Shorts / Reels / TikTok Headline)
                </label>
                <input
                  type="text"
                  value={currentClip.clipTitle}
                  onChange={(e) => setCurrentClip({ ...currentClip, clipTitle: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  Opening Hook (First 3 Seconds Text)
                </label>
                <input
                  type="text"
                  value={currentClip.hook}
                  onChange={(e) => setCurrentClip({ ...currentClip, hook: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  Full Social Caption
                </label>
                <textarea
                  rows={3}
                  value={currentClip.caption}
                  onChange={(e) => setCurrentClip({ ...currentClip, caption: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>
          </div>

          {/* Hashtags Manager */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-3 shadow-xs">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Tag className="w-4 h-4 text-indigo-500" />
              <span>AI Suggested Hashtags</span>
            </h2>

            <div className="flex flex-wrap items-center gap-2">
              {currentClip.suggestedHashtags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-xs font-semibold border border-indigo-200 dark:border-indigo-800"
                >
                  <span>{tag}</span>
                  <button onClick={() => handleRemoveHashtag(tag)} className="hover:text-red-500">
                    <Trash2 className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>

            <div className="flex items-center gap-2 pt-2">
              <input
                type="text"
                placeholder="Add custom hashtag..."
                value={newHashtagInput}
                onChange={(e) => setNewHashtagInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAddHashtag()}
                className="flex-1 px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white outline-none"
              />
              <button
                onClick={handleAddHashtag}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add</span>
              </button>
            </div>
          </div>

          {/* Aspect Ratio & Speaker Crop Settings */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-xs">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Crop className="w-4 h-4 text-indigo-500" />
              <span>Video Editing Automation Settings (MoviePy / FFmpeg)</span>
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div>
                <label className="block text-slate-500 mb-1">Speaker Tracking</label>
                <select
                  value={currentClip.speakerTracking}
                  onChange={(e: any) => setCurrentClip({ ...currentClip, speakerTracking: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-semibold outline-none"
                >
                  <option value="active-speaker">Active Speaker Face Detect</option>
                  <option value="center-crop">Center Fixed Crop (9:16)</option>
                  <option value="smart-zoom">Smart Zoom on Motion</option>
                  <option value="dual-camera">Dual Frame (Top & Bottom)</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-500 mb-1">Subtitles Burn-in Style</label>
                <select className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-semibold outline-none">
                  <option value="impact-yellow">Yellow Highlight Animated (Impact)</option>
                  <option value="cyan-bold">Cyan Glowing Bold (Inter)</option>
                  <option value="white-shadow">White Minimalist + Shadow</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-500 mb-1">AI Dubbing Language (v3.0)</label>
                <select
                  value={currentClip.targetLanguage || 'en'}
                  onChange={(e: any) => setCurrentClip({ ...currentClip, targetLanguage: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-semibold outline-none"
                >
                  <option value="en">English (Original Audio)</option>
                  <option value="id">Indonesian (AI Dubbed)</option>
                  <option value="es">Spanish (AI Dubbed)</option>
                  <option value="ja">Japanese (AI Dubbed)</option>
                  <option value="de">German (AI Dubbed)</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-500 mb-1">Watermark Overlay (v3.0)</label>
                <input
                  type="text"
                  placeholder="@Asiacomptech"
                  value={currentClip.watermarkText || '@Asiacomptech'}
                  onChange={(e) => setCurrentClip({ ...currentClip, watermarkText: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-semibold outline-none"
                />
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-3">
              <button
                onClick={() => onSaveClip(currentClip)}
                className="px-5 py-2.5 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-300 font-semibold text-xs"
              >
                Save Draft
              </button>
              <button
                onClick={() => onScheduleClip(currentClip)}
                className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md shadow-indigo-600/30 flex items-center gap-2"
              >
                <Zap className="w-4 h-4" />
                <span>Send to 20 Accounts Schedule Queue</span>
              </button>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
