import React, { useState } from 'react';
import { Track } from '../types';
import { soundEffects } from '../utils/soundEffects';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  ListMusic,
  BookOpen,
  Music,
  Sparkles,
  ChevronUp,
  Disc
} from 'lucide-react';

interface GlassMusicPlayerProps {
  currentTrack: Track;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onPrevTrack: () => void;
  onNextTrack: () => void;
  currentTime: number;
  duration: number;
  onSeek: (time: number) => void;
  volume: number;
  onVolumeChange: (vol: number) => void;
  tracks: Track[];
  onSelectTrack: (track: Track) => void;
  onOpenLyrics: () => void;
}

export const GlassMusicPlayer: React.FC<GlassMusicPlayerProps> = ({
  currentTrack,
  isPlaying,
  onTogglePlay,
  onPrevTrack,
  onNextTrack,
  currentTime,
  duration,
  onSeek,
  volume,
  onVolumeChange,
  tracks,
  onSelectTrack,
  onOpenLyrics
}) => {
  const [showTrackQueue, setShowTrackQueue] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [prevVolume, setPrevVolume] = useState(0.8);

  const formatTime = (secs: number) => {
    if (isNaN(secs)) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const handleMuteToggle = () => {
    soundEffects.playCassetteClick();
    if (isMuted) {
      setIsMuted(false);
      onVolumeChange(prevVolume);
    } else {
      setPrevVolume(volume);
      setIsMuted(true);
      onVolumeChange(0);
    }
  };

  const handleSeekChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(e.target.value);
    onSeek(newTime);
  };

  return (
    <>
      {/* Track Queue Drawer Popup */}
      {showTrackQueue && (
        <div className="fixed bottom-24 right-4 z-40 w-80 sm:w-96 max-h-[380px] overflow-y-auto glass-panel rounded-2xl p-4 border border-rose-500/30 shadow-[0_10px_40px_rgba(0,0,0,0.8)] backdrop-blur-xl">
          <div className="flex items-center justify-between pb-3 border-b border-rose-500/20 text-xs font-tech text-amber-300">
            <span className="flex items-center gap-1.5 font-bold uppercase">
              <ListMusic className="w-4 h-4 text-rose-400" />
              T-Series Cassette Tracklist ({tracks.length} Hits)
            </span>
            <button
              onClick={() => setShowTrackQueue(false)}
              className="px-2 py-0.5 rounded bg-neutral-800 text-slate-300 hover:bg-neutral-700"
            >
              ✕
            </button>
          </div>

          <div className="mt-3 space-y-2">
            {tracks.map((t) => {
              const isCurrent = t.id === currentTrack.id;
              return (
                <div
                  key={t.id}
                  onClick={() => {
                    soundEffects.playCassetteClick();
                    onSelectTrack(t);
                    setShowTrackQueue(false);
                  }}
                  className={`p-2.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                    isCurrent
                      ? 'bg-rose-950/80 border-rose-500/50 text-amber-200 shadow-md'
                      : 'bg-neutral-900/60 hover:bg-neutral-800/80 border-neutral-800 text-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-2.5 overflow-hidden">
                    <div
                      className={`w-7 h-7 rounded-lg flex items-center justify-center font-tech text-xs font-bold ${
                        isCurrent ? 'bg-amber-400 text-neutral-950' : 'bg-neutral-800 text-slate-400'
                      }`}
                    >
                      {isCurrent ? <Disc className="w-4 h-4 animate-spin text-neutral-950" /> : t.cassetteIndex}
                    </div>

                    <div className="truncate">
                      <h4 className="text-xs font-bold font-heading truncate">{t.title}</h4>
                      <p className="text-[10px] font-handwriting text-rose-200/80 truncate">
                        {t.movie} ({t.year})
                      </p>
                    </div>
                  </div>

                  <span className="text-[10px] font-tech px-2 py-0.5 rounded bg-neutral-950 text-amber-300/80 border border-neutral-800">
                    {t.cassetteSide}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Main Bottom Glassmorphism Player Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 px-3 pb-3 pt-1">
        <div className="max-w-5xl mx-auto glass-panel rounded-2xl p-3 sm:p-4 border border-rose-500/30 shadow-[0_10px_30px_rgba(0,0,0,0.9)] backdrop-blur-2xl bg-neutral-950/80">
          
          {/* Top Progress Bar Scrubber */}
          <div className="relative mb-2 group">
            <input
              type="range"
              min={0}
              max={duration || 100}
              value={currentTime}
              onChange={handleSeekChange}
              className="w-full h-1.5 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-rose-500 focus:outline-none"
            />
            <div className="flex items-center justify-between text-[10px] font-tech text-amber-300/80 mt-1">
              <span>{formatTime(currentTime)}</span>
              <span className="text-rose-400 font-bold hidden sm:inline">
                ♫ {currentTrack.title} — {currentTrack.movie} ({currentTrack.year})
              </span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {/* Main Controls & Info Row */}
          <div className="flex items-center justify-between gap-2 sm:gap-4">
            
            {/* Left: Track Information */}
            <div className="flex items-center gap-3 min-w-0 max-w-[200px] sm:max-w-xs">
              <div
                className={`w-10 h-10 rounded-xl bg-gradient-to-br from-rose-600 to-amber-600 p-0.5 flex-shrink-0 shadow-md ${
                  isPlaying ? 'animate-pulse' : ''
                }`}
              >
                <div className="w-full h-full bg-neutral-950 rounded-[10px] flex items-center justify-center">
                  <Music className={`w-5 h-5 text-amber-400 ${isPlaying ? 'animate-bounce' : ''}`} />
                </div>
              </div>

              <div className="min-w-0">
                <h3 className="text-xs sm:text-sm font-bold font-heading text-rose-100 truncate">
                  {currentTrack.title}
                </h3>
                <p className="text-[11px] font-handwriting text-amber-200/90 truncate">
                  {currentTrack.movie} • {currentTrack.coSingers.join(', ')}
                </p>
              </div>
            </div>

            {/* Center: Playback Action Buttons */}
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                onClick={() => {
                  soundEffects.playCassetteClick();
                  onPrevTrack();
                }}
                className="p-2 rounded-xl bg-neutral-900/80 hover:bg-neutral-800 text-slate-200 border border-neutral-700 active:scale-95 transition-all shadow"
                title="Previous Track"
              >
                <SkipBack className="w-4 h-4" />
              </button>

              <button
                onClick={() => {
                  soundEffects.playCassetteClick();
                  onTogglePlay();
                }}
                className="p-3 rounded-2xl bg-gradient-to-r from-amber-400 to-rose-500 hover:from-amber-300 hover:to-rose-400 text-neutral-950 shadow-[0_0_20px_rgba(244,114,182,0.4)] active:scale-95 transition-all"
                title={isPlaying ? 'Pause' : 'Play'}
              >
                {isPlaying ? (
                  <Pause className="w-5 h-5 fill-neutral-950" />
                ) : (
                  <Play className="w-5 h-5 fill-neutral-950 ml-0.5" />
                )}
              </button>

              <button
                onClick={() => {
                  soundEffects.playCassetteClick();
                  onNextTrack();
                }}
                className="p-2 rounded-xl bg-neutral-900/80 hover:bg-neutral-800 text-slate-200 border border-neutral-700 active:scale-95 transition-all shadow"
                title="Next Track"
              >
                <SkipForward className="w-4 h-4" />
              </button>
            </div>

            {/* Right: Lyrics, Queue & Volume Controls */}
            <div className="flex items-center gap-2">
              {/* Lyrics Modal Toggle */}
              <button
                onClick={() => {
                  soundEffects.playCassetteClick();
                  onOpenLyrics();
                }}
                className="px-2.5 py-1.5 rounded-xl bg-rose-950/80 hover:bg-rose-900 text-rose-200 border border-rose-500/30 text-xs font-tech font-bold flex items-center gap-1 transition-all shadow"
                title="View Karaoke Lyrics"
              >
                <BookOpen className="w-3.5 h-3.5 text-rose-400" />
                <span className="hidden md:inline">LYRICS</span>
              </button>

              {/* Tracklist Queue Toggle */}
              <button
                onClick={() => {
                  soundEffects.playCassetteClick();
                  setShowTrackQueue(!showTrackQueue);
                }}
                className={`p-2 rounded-xl border transition-all shadow ${
                  showTrackQueue
                    ? 'bg-amber-400 text-neutral-950 border-amber-300'
                    : 'bg-neutral-900/80 hover:bg-neutral-800 text-slate-200 border-neutral-700'
                }`}
                title="Song Queue"
              >
                <ListMusic className="w-4 h-4" />
              </button>

              {/* Volume Slider Controls */}
              <div className="hidden sm:flex items-center gap-1.5 ml-1 bg-neutral-900/80 p-1.5 rounded-xl border border-neutral-800">
                <button onClick={handleMuteToggle} className="text-amber-400 hover:text-amber-300">
                  {isMuted || volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={isMuted ? 0 : volume}
                  onChange={(e) => {
                    setIsMuted(false);
                    onVolumeChange(parseFloat(e.target.value));
                  }}
                  className="w-16 h-1 bg-neutral-700 rounded appearance-none cursor-pointer accent-amber-400"
                />
              </div>
            </div>

          </div>

        </div>
      </div>
    </>
  );
};
