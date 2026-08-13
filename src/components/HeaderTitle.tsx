import React from 'react';
import { Radio, Disc, Sparkles, Heart } from 'lucide-react';
import { SLANG_PHRASES } from '../data/udithits';

export const HeaderTitle: React.FC = () => {
  return (
    <header className="relative z-10 pt-6 pb-4 px-4 text-center max-w-5xl mx-auto">
      {/* Top Retro Badges */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-3 text-xs tracking-wider font-tech text-amber-300/80">
        <span className="px-2.5 py-1 rounded-full bg-rose-950/60 border border-rose-500/30 flex items-center gap-1.5 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          STEREO HI-FI 1990-2005
        </span>
        <span className="px-2.5 py-1 rounded-full bg-amber-950/60 border border-amber-500/30 flex items-center gap-1.5">
          <Radio className="w-3.5 h-3.5 text-amber-400" />
          93.5 RETRO FM • PURANI JEANS
        </span>
        <span className="px-2.5 py-1 rounded-full bg-indigo-950/60 border border-indigo-500/30 flex items-center gap-1.5">
          <Disc className="w-3.5 h-3.5 text-rose-400" />
          T-SERIES ORIGINAL CASSETTE
        </span>
      </div>

      {/* Main Title with Metallic Gold 90s Bollywood Typography */}
      <div className="relative inline-block my-1">
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif-title tracking-tight font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-amber-100 via-amber-300 to-amber-600 gold-text-glow leading-tight">
          Hits of Udit Narayan
        </h1>
        <div className="absolute -top-3 -right-6 hidden sm:block text-rose-400 animate-bounce">
          <Sparkles className="w-6 h-6" />
        </div>
        <div className="absolute -bottom-2 -left-6 hidden sm:block text-amber-400">
          <Heart className="w-5 h-5 fill-rose-500/40 text-rose-400 animate-pulse" />
        </div>
      </div>

      {/* Tagline / Subtitle */}
      <p className="mt-2 text-base sm:text-xl font-heading tracking-widest text-rose-200/90 max-w-2xl mx-auto flex items-center justify-center gap-2">
        <span className="h-[1px] w-8 bg-gradient-to-r from-transparent to-rose-400/60"></span>
        The Golden Voice of 90s Romance
        <span className="h-[1px] w-8 bg-gradient-to-l from-transparent to-rose-400/60"></span>
      </p>

      {/* Nostalgic Slang Ticker */}
      <div className="mt-3 flex items-center justify-center gap-3 text-xs font-handwriting text-amber-200/70 overflow-hidden">
        <span className="text-sm">✨</span>
        <span className="text-amber-100 font-semibold text-lg drop-shadow">
          "{SLANG_PHRASES[Math.floor(Math.random() * SLANG_PHRASES.length)]}"
        </span>
        <span className="text-sm">✨</span>
      </div>
    </header>
  );
};
