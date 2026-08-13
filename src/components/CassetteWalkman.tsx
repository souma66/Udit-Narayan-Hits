import React, { useState, useEffect } from 'react';
import { Track } from '../types';
import { soundEffects } from '../utils/soundEffects';
import { Play, Pause, RotateCcw, Volume2, Sparkles, Disc, RefreshCw, Zap } from 'lucide-react';
import { motion } from 'motion/react';

interface CassetteWalkmanProps {
  currentTrack: Track;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onPrevTrack: () => void;
  onNextTrack: () => void;
  currentSide: 'Side A' | 'Side B';
  onFlipSide: () => void;
  currentTime: number;
  duration: number;
  onSeek: (time: number) => void;
}

export const CassetteWalkman: React.FC<CassetteWalkmanProps> = ({
  currentTrack,
  isPlaying,
  onTogglePlay,
  onPrevTrack,
  onNextTrack,
  currentSide,
  onFlipSide,
  currentTime,
  duration,
  onSeek
}) => {
  const [isRewindingWithPencil, setIsRewindingWithPencil] = useState(false);
  const [dolbyOn, setDolbyOn] = useState(true);
  const [pencilAngle, setPencilAngle] = useState(0);

  // Handle Pencil Rewind Interaction
  const handlePencilRewind = () => {
    setIsRewindingWithPencil(true);
    soundEffects.playPencilRewindSound();
    setPencilAngle((prev) => prev + 45);

    // Rewind current time by 8 seconds
    const newTime = Math.max(0, currentTime - 8);
    onSeek(newTime);

    setTimeout(() => {
      setIsRewindingWithPencil(false);
    }, 300);
  };

  // Listen for 'R' key shortcut for Pencil Rewind
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'r' || e.key === 'R') {
        handlePencilRewind();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentTime]);

  // Calculate Tape Reel Fill Ratio
  const progressPercent = duration > 0 ? (currentTime / duration) : 0;
  // Left reel starts full (1.0), empties down to 0.25
  const leftReelSize = 48 - (progressPercent * 24);
  // Right reel starts small (24), grows to 48
  const rightReelSize = 24 + (progressPercent * 24);

  return (
    <div className="relative z-10 my-6 max-w-4xl mx-auto px-4">
      {/* Walkman Chassis Container */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border-2 border-amber-500/30 shadow-[0_20px_50px_rgba(0,0,0,0.8)] relative overflow-hidden bg-gradient-to-b from-neutral-900 via-neutral-950 to-purple-950/80">
        
        {/* Top Metallic Walkman Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b border-rose-500/20 text-xs font-tech">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-rose-500 animate-ping"></span>
            <span className="font-bold text-amber-300 tracking-wider">T-SERIES STEREO WALKMAN • MODEL WM-90S</span>
          </div>

          <div className="flex items-center gap-3">
            {/* Dolby NR Toggle */}
            <button
              onClick={() => {
                setDolbyOn(!dolbyOn);
                soundEffects.playCassetteClick();
              }}
              className={`px-2.5 py-1 rounded text-[10px] font-bold border transition-all flex items-center gap-1 ${
                dolbyOn
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 shadow-[0_0_8px_rgba(245,158,11,0.3)]'
                  : 'bg-neutral-800 text-neutral-400 border-neutral-700'
              }`}
              title="Toggle Dolby B Noise Reduction filter"
            >
              <Zap className="w-3 h-3 text-amber-400" />
              DOLBY B NR: {dolbyOn ? 'ON' : 'OFF'}
            </button>

            {/* Flip Side A/B */}
            <button
              onClick={() => {
                soundEffects.playCassetteClick();
                soundEffects.playRadioStatic(0.2);
                onFlipSide();
              }}
              className="px-3 py-1 rounded bg-rose-950/80 hover:bg-rose-900/80 text-rose-200 border border-rose-500/30 flex items-center gap-1.5 transition-all shadow"
            >
              <RefreshCw className="w-3.5 h-3.5 text-rose-400" />
              FLIP TO {currentSide === 'Side A' ? 'SIDE B' : 'SIDE A'}
            </button>
          </div>
        </div>

        {/* Cassette Deck Window Body */}
        <div className="relative bg-neutral-950/90 rounded-2xl p-5 border-2 border-neutral-800 shadow-inner">
          
          {/* Transparent Window Overlay & Tape Hubs */}
          <div className="relative bg-neutral-900/80 border border-neutral-700/60 rounded-xl p-4 overflow-hidden vintage-tape-texture">
            
            {/* Cassette Tape Header Label */}
            <div className="bg-gradient-to-r from-rose-900/90 via-amber-900/90 to-red-900/90 p-3 rounded-lg border border-amber-500/40 flex items-center justify-between shadow-md mb-4">
              <div className="flex items-center gap-3">
                <div className="bg-amber-400 text-neutral-950 font-bold px-2 py-0.5 text-xs rounded font-tech">
                  {currentSide}
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold font-heading text-amber-100 leading-tight">
                    {currentTrack.title}
                  </h3>
                  <p className="text-xs font-handwriting text-rose-200/90 text-sm">
                    Movie: {currentTrack.movie} ({currentTrack.year}) • {currentTrack.coSingers.join(', ')}
                  </p>
                </div>
              </div>

              <div className="hidden sm:flex flex-col items-end text-[10px] font-tech text-amber-300/80">
                <span>STEREO HIGH-BIAS</span>
                <span className="text-rose-400 font-bold">MRP ₹35.00</span>
              </div>
            </div>

            {/* Central Spools & Magnetic Tape Window */}
            <div className="relative bg-neutral-950/95 rounded-xl p-6 border border-neutral-800 flex items-center justify-around my-2 min-h-[160px]">
              
              {/* Left Spool Reel */}
              <div className="relative flex items-center justify-center">
                {/* Magnetic Tape Coil (Dark Brown Outer Ring) */}
                <div
                  className="rounded-full bg-amber-950 border-2 border-amber-900/80 flex items-center justify-center transition-all duration-300 shadow-inner"
                  style={{ width: `${leftReelSize * 2}px`, height: `${leftReelSize * 2}px` }}
                >
                  {/* White Toothed Center Wheel */}
                  <div
                    className={`w-14 h-14 rounded-full bg-slate-100 border-4 border-slate-300 flex items-center justify-center shadow-lg ${
                      isPlaying ? 'animate-spin-tape' : isRewindingWithPencil ? 'animate-reverse-spin' : ''
                    }`}
                  >
                    <div className="w-8 h-8 rounded-full bg-neutral-900 flex items-center justify-center">
                      <div className="w-4 h-4 bg-slate-300 rounded-full border border-neutral-700"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tape Path & Window Bridge (Center Transparent Section) */}
              <div className="flex-1 mx-4 h-16 bg-neutral-900/60 rounded border border-neutral-800 relative flex items-center justify-between px-3 overflow-hidden">
                {/* Magnetic Ribbon Bar */}
                <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 h-4 bg-amber-950/90 border-y border-amber-800/50"></div>
                
                {/* Live Digital Tape Counter */}
                <div className="relative z-10 bg-black/90 px-2.5 py-1 rounded border border-rose-500/40 font-tech text-xs text-rose-400 font-bold tracking-widest shadow">
                  TAPE COUNT: {Math.floor(currentTime / 60).toString().padStart(2, '0')}:
                  {Math.floor(currentTime % 60).toString().padStart(2, '0')}
                </div>

                {/* Live Equalizer LED VU Meters */}
                <div className="relative z-10 flex items-end gap-1 h-8">
                  {[...Array(6)].map((_, i) => (
                    <div
                      key={i}
                      className="w-1.5 bg-neutral-800 rounded-t overflow-hidden flex flex-col justify-end h-full"
                    >
                      <div
                        className={`w-full rounded-t transition-all duration-150 ${
                          i < 3 ? 'bg-emerald-400' : i < 5 ? 'bg-amber-400' : 'bg-rose-500'
                        }`}
                        style={{
                          height: isPlaying ? `${Math.floor(Math.random() * 80 + 20)}%` : '15%'
                        }}
                      ></div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Spool Reel */}
              <div className="relative flex items-center justify-center">
                <div
                  className="rounded-full bg-amber-950 border-2 border-amber-900/80 flex items-center justify-center transition-all duration-300 shadow-inner"
                  style={{ width: `${rightReelSize * 2}px`, height: `${rightReelSize * 2}px` }}
                >
                  <div
                    className={`w-14 h-14 rounded-full bg-slate-100 border-4 border-slate-300 flex items-center justify-center shadow-lg ${
                      isPlaying ? 'animate-spin-tape' : isRewindingWithPencil ? 'animate-reverse-spin' : ''
                    }`}
                  >
                    <div className="w-8 h-8 rounded-full bg-neutral-900 flex items-center justify-center">
                      <div className="w-4 h-4 bg-slate-300 rounded-full border border-neutral-700"></div>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Bottom Cassette Label Info */}
            <div className="mt-3 text-center">
              <p className="text-xs font-handwriting text-amber-200/90 text-base">
                "{currentTrack.iconicLine}"
              </p>
            </div>

          </div>

          {/* Interactive Nataraj Pencil Rewind Station */}
          <div className="mt-4 p-3 bg-amber-950/30 rounded-xl border border-amber-500/20 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <div
                className="w-8 h-8 rounded-full bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-300 font-bold text-sm cursor-pointer hover:scale-110 transition-transform"
                onClick={handlePencilRewind}
                title="Click pencil to rewind tape!"
              >
                ✏️
              </div>
              <div>
                <span className="text-xs font-bold font-tech text-amber-300 block">
                  NATARAJ PENCIL REWIND TOOL
                </span>
                <span className="text-[11px] font-handwriting text-rose-200">
                  Save Walkman battery! Click pencil or press 'R' to rewind tape!
                </span>
              </div>
            </div>

            <button
              onClick={handlePencilRewind}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-tech border flex items-center gap-1.5 transition-all shadow ${
                isRewindingWithPencil
                  ? 'bg-amber-500 text-neutral-950 border-amber-300 scale-95'
                  : 'bg-amber-900/50 hover:bg-amber-800/60 text-amber-200 border-amber-500/30'
              }`}
            >
              <RotateCcw className={`w-3.5 h-3.5 ${isRewindingWithPencil ? 'animate-spin' : ''}`} />
              SPIN PENCIL (REWIND 8s)
            </button>
          </div>

        </div>

        {/* Physical Mechanical Walkman Buttons */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-rose-500/20">
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                soundEffects.playCassetteClick();
                onPrevTrack();
              }}
              className="px-4 py-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-slate-200 font-tech text-xs border border-neutral-700 active:translate-y-0.5 shadow transition-all"
            >
              ⏮ PREV TAPE
            </button>

            <button
              onClick={() => {
                soundEffects.playCassetteClick();
                onTogglePlay();
              }}
              className={`px-6 py-2.5 rounded-xl font-bold font-tech text-sm border active:translate-y-0.5 shadow-lg flex items-center gap-2 transition-all ${
                isPlaying
                  ? 'bg-rose-600 hover:bg-rose-500 text-white border-rose-400'
                  : 'bg-amber-500 hover:bg-amber-400 text-neutral-950 border-amber-300'
              }`}
            >
              {isPlaying ? <Pause className="w-4 h-4 fill-white" /> : <Play className="w-4 h-4 fill-neutral-950" />}
              {isPlaying ? 'PAUSE WALKMAN' : 'PLAY CASSETTE'}
            </button>

            <button
              onClick={() => {
                soundEffects.playCassetteClick();
                onNextTrack();
              }}
              className="px-4 py-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-slate-200 font-tech text-xs border border-neutral-700 active:translate-y-0.5 shadow transition-all"
            >
              NEXT TAPE ⏭
            </button>
          </div>

          <div className="text-xs font-tech text-amber-300/80 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>SELECT TRACK OR FLIP SIDE A/B</span>
          </div>
        </div>

      </div>
    </div>
  );
};
