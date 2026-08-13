import React, { useState, useEffect } from 'react';
import { Quote } from '../types';
import { NOSTALGIA_QUOTES } from '../data/udithits';
import { Quote as QuoteIcon, Heart, Sparkles, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface RotatingQuotesProps {
  onSelectSongQuote?: (movie: string) => void;
}

export const RotatingQuotes: React.FC<RotatingQuotesProps> = ({ onSelectSongQuote }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % NOSTALGIA_QUOTES.length);
    }, 6000); // Auto change every 6 seconds

    return () => clearInterval(interval);
  }, [isPaused]);

  const currentQuote: Quote = NOSTALGIA_QUOTES[currentIndex];

  return (
    <section 
      className="relative z-10 my-4 max-w-3xl mx-auto px-4"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="glass-card rounded-2xl p-5 sm:p-6 border border-amber-500/20 relative overflow-hidden group shadow-2xl">
        {/* Glow backdrop */}
        <div className="absolute -top-12 -left-12 w-32 h-32 bg-rose-500/10 rounded-full blur-2xl group-hover:bg-rose-500/20 transition-all"></div>
        <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl group-hover:bg-amber-500/20 transition-all"></div>

        {/* Top Header Label */}
        <div className="flex items-center justify-between text-xs font-tech text-amber-300/80 mb-3 border-b border-rose-500/10 pb-2">
          <span className="flex items-center gap-1.5 font-semibold uppercase tracking-wider text-rose-300">
            <QuoteIcon className="w-3.5 h-3.5 text-rose-400" />
            Nostalgic Lyric Memories • Udit Ji's Golden Era
          </span>
          <span className="flex items-center gap-1 bg-rose-950/80 px-2 py-0.5 rounded text-[10px] text-rose-300 border border-rose-500/20">
            <Sparkles className="w-3 h-3 text-amber-400 animate-spin" />
            AUTO-CHANGING
          </span>
        </div>

        {/* Quote Content with Motion Animation */}
        <div className="min-h-[100px] flex flex-col justify-center relative my-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuote.id}
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="text-center"
            >
              <p className="text-xl sm:text-2xl font-handwriting text-rose-100 leading-relaxed font-bold tracking-wide rose-glow px-2">
                "{currentQuote.lyrics}"
              </p>

              <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs font-heading">
                <span className="text-amber-300 font-bold flex items-center gap-1 bg-amber-950/60 px-2.5 py-1 rounded-md border border-amber-500/30">
                  <Music className="w-3.5 h-3.5 text-amber-400" />
                  {currentQuote.song}
                </span>
                <span className="text-slate-300">from</span>
                <span className="text-rose-300 font-semibold italic bg-rose-950/60 px-2.5 py-1 rounded-md border border-rose-500/30">
                  {currentQuote.movie} ({currentQuote.year})
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-purple-900/40 text-purple-200 border border-purple-500/20 font-tech">
                  {currentQuote.vibe}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Progress Dots Indicator */}
        <div className="mt-4 flex items-center justify-center gap-1.5">
          {NOSTALGIA_QUOTES.map((q, idx) => (
            <button
              key={q.id}
              onClick={() => {
                setCurrentIndex(idx);
                if (onSelectSongQuote) onSelectSongQuote(q.movie);
              }}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === currentIndex
                  ? 'w-6 bg-gradient-to-r from-amber-400 to-rose-500 shadow-sm'
                  : 'w-1.5 bg-slate-700 hover:bg-slate-500'
              }`}
              title={`${q.song} (${q.movie})`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
