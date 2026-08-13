import React from 'react';
import { Track } from '../types';
import { soundEffects } from '../utils/soundEffects';
import { X, Sparkles, Music, Film, Award, Heart } from 'lucide-react';

interface LyricsModalProps {
  track: Track;
  isOpen: boolean;
  onClose: () => void;
}

export const LyricsModal: React.FC<LyricsModalProps> = ({ track, isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="glass-panel w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-3xl p-6 sm:p-8 border-2 border-amber-500/30 shadow-[0_20px_60px_rgba(0,0,0,0.9)] relative bg-gradient-to-b from-neutral-900 via-neutral-950 to-rose-950/80">
        
        {/* Close Button */}
        <button
          onClick={() => {
            soundEffects.playCassetteClick();
            onClose();
          }}
          className="absolute top-4 right-4 p-2 rounded-full bg-neutral-800 hover:bg-rose-900/80 text-slate-300 border border-neutral-700 transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex flex-wrap items-center gap-3 pb-4 border-b border-rose-500/20 mb-4">
          <span className="px-2.5 py-1 rounded bg-amber-400 text-neutral-950 font-bold text-xs font-tech">
            90s KARAOKE LYRICS
          </span>
          <span className="text-xs font-tech text-amber-300">
            {track.cassetteSide} • TRACK #{track.cassetteIndex}
          </span>
        </div>

        {/* Title & Movie Info */}
        <div className="mb-6">
          <h2 className="text-3xl sm:text-4xl font-bold font-serif-title text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-rose-300 gold-text-glow">
            {track.title}
          </h2>
          <div className="mt-2 flex flex-wrap items-center gap-3 text-xs font-heading text-rose-200/90">
            <span className="flex items-center gap-1 bg-rose-950/80 px-2.5 py-1 rounded-lg border border-rose-500/30">
              <Film className="w-3.5 h-3.5 text-rose-400" />
              Movie: {track.movie} ({track.year})
            </span>
            <span className="flex items-center gap-1 bg-amber-950/80 px-2.5 py-1 rounded-lg border border-amber-500/30">
              <Music className="w-3.5 h-3.5 text-amber-400" />
              Co-Singers: {track.coSingers.join(', ')}
            </span>
          </div>
        </div>

        {/* Lyrics Verse Container */}
        <div className="bg-neutral-950/90 p-5 rounded-2xl border border-neutral-800 my-4 shadow-inner">
          <h4 className="text-xs font-tech text-amber-300 uppercase tracking-widest mb-3 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            Sing Along Lyrics
          </h4>
          <pre className="whitespace-pre-wrap font-handwriting text-xl text-rose-100 leading-relaxed tracking-wide">
            {track.lyricsSnippet}
          </pre>
        </div>

        {/* Track Details & Nostalgia Trivia */}
        <div className="grid sm:grid-cols-2 gap-4 mt-6">
          <div className="p-4 rounded-xl bg-neutral-900/80 border border-neutral-800">
            <h5 className="text-xs font-tech text-amber-300 font-bold mb-1 flex items-center gap-1">
              <Award className="w-3.5 h-3.5 text-amber-400" />
              ACCOLADES & CREW
            </h5>
            <p className="text-xs text-slate-300 leading-relaxed">
              <strong>Composer:</strong> {track.composer}<br />
              <strong>Lyricist:</strong> {track.lyricist}<br />
              <strong>Actors:</strong> {track.actorsFeatured}<br />
              <strong>Honors:</strong> {track.awardInfo || 'Bollywood Evergreen Hit'}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-rose-950/40 border border-rose-500/20">
            <h5 className="text-xs font-tech text-rose-300 font-bold mb-1 flex items-center gap-1">
              <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-500/40" />
              90s MEMORY NOTE
            </h5>
            <p className="text-xs font-handwriting text-lg text-amber-200/90 leading-snug">
              "{track.memoryNote}"
            </p>
          </div>
        </div>

        <div className="mt-6 text-center">
          <button
            onClick={() => {
              soundEffects.playCassetteClick();
              onClose();
            }}
            className="px-6 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-neutral-950 font-tech font-bold text-xs shadow"
          >
            RETURN TO WALKMAN
          </button>
        </div>

      </div>
    </div>
  );
};
