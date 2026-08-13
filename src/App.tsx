import React, { useState, useEffect } from 'react';
import { TRACKS } from './data/udithits';
import { Track } from './types';
import { HeaderTitle } from './components/HeaderTitle';
import { RotatingQuotes } from './components/RotatingQuotes';
import { CassetteWalkman } from './components/CassetteWalkman';
import { InteractiveLoveNotes } from './components/InteractiveLoveNotes';
import { GlassMusicPlayer } from './components/GlassMusicPlayer';
import { LyricsModal } from './components/LyricsModal';
import { RetroStatusBar } from './components/RetroStatusBar';
import { YouTubeAudioController } from './components/YouTubeAudioController';
import { soundEffects } from './utils/soundEffects';

export default function App() {
  const [currentTrack, setCurrentTrack] = useState<Track>(TRACKS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(295);
  const [volume, setVolume] = useState(0.8);
  const [currentSide, setCurrentSide] = useState<'Side A' | 'Side B'>('Side A');
  const [isLyricsOpen, setIsLyricsOpen] = useState(false);

  // Filter tracks by cassette side or get all
  const sideATracks = TRACKS.filter((t) => t.cassetteSide === 'Side A');
  const sideBTracks = TRACKS.filter((t) => t.cassetteSide === 'Side B');
  const activeTracks = currentSide === 'Side A' ? sideATracks : sideBTracks;

  // Handle Play/Pause Toggle
  const handleTogglePlay = () => {
    soundEffects.playCassetteClick();
    setIsPlaying(!isPlaying);
  };

  // Handle Track Navigation
  const handleNextTrack = () => {
    const currentIndex = TRACKS.findIndex((t) => t.id === currentTrack.id);
    const nextIndex = (currentIndex + 1) % TRACKS.length;
    const nextTrack = TRACKS[nextIndex];
    setCurrentTrack(nextTrack);
    setCurrentSide(nextTrack.cassetteSide);
    setCurrentTime(0);
    setIsPlaying(true);
  };

  const handlePrevTrack = () => {
    const currentIndex = TRACKS.findIndex((t) => t.id === currentTrack.id);
    const prevIndex = (currentIndex - 1 + TRACKS.length) % TRACKS.length;
    const prevTrack = TRACKS[prevIndex];
    setCurrentTrack(prevTrack);
    setCurrentSide(prevTrack.cassetteSide);
    setCurrentTime(0);
    setIsPlaying(true);
  };

  const handleSelectTrack = (track: Track) => {
    setCurrentTrack(track);
    setCurrentSide(track.cassetteSide);
    setCurrentTime(0);
    setIsPlaying(true);
  };

  const handleFlipSide = () => {
    const newSide = currentSide === 'Side A' ? 'Side B' : 'Side A';
    setCurrentSide(newSide);
    const sideTracks = TRACKS.filter((t) => t.cassetteSide === newSide);
    if (sideTracks.length > 0) {
      setCurrentTrack(sideTracks[0]);
      setCurrentTime(0);
    }
  };

  // Handle Song Selection from Rotating Quotes
  const handleSelectSongFromQuote = (movieName: string) => {
    const foundTrack = TRACKS.find((t) => t.movie.toLowerCase().includes(movieName.toLowerCase()));
    if (foundTrack) {
      handleSelectTrack(foundTrack);
    }
  };

  // Global Keyboard Shortcuts (Space for Play/Pause, 'N' for Next, 'P' for Prev)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      if (e.code === 'Space') {
        e.preventDefault();
        handleTogglePlay();
      } else if (e.key === 'n' || e.key === 'N') {
        handleNextTrack();
      } else if (e.key === 'p' || e.key === 'P') {
        handlePrevTrack();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPlaying, currentTrack]);

  return (
    <div className="min-h-screen bg-neutral-950 text-slate-100 relative overflow-hidden bg-grain pb-32 selection:bg-rose-500 selection:text-white font-sans">
      
      {/* Rich Nostalgic Background Canvas */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* Soft Glowing Atmosphere Lights */}
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-rose-900/20 rounded-full blur-[140px] animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-amber-900/20 rounded-full blur-[130px]"></div>
        <div className="absolute top-1/2 left-10 w-[400px] h-[400px] bg-purple-950/30 rounded-full blur-[120px]"></div>

        {/* Vintage Musical Note Bokeh Accents */}
        <div className="absolute top-20 right-12 text-6xl text-amber-500/10 rotate-12 select-none font-serif">
          🎵
        </div>
        <div className="absolute bottom-40 left-16 text-7xl text-rose-500/10 -rotate-12 select-none font-serif">
          🎶
        </div>
      </div>

      {/* Retro Status Header Bar */}
      <RetroStatusBar />

      {/* Main Title Section */}
      <HeaderTitle />

      {/* Rotating Nostalgic Lyrics & Quotes */}
      <RotatingQuotes onSelectSongQuote={handleSelectSongFromQuote} />

      {/* Central Visual Interactive Cassette Walkman */}
      <CassetteWalkman
        currentTrack={currentTrack}
        isPlaying={isPlaying}
        onTogglePlay={handleTogglePlay}
        onPrevTrack={handlePrevTrack}
        onNextTrack={handleNextTrack}
        currentSide={currentSide}
        onFlipSide={handleFlipSide}
        currentTime={currentTime}
        duration={duration}
        onSeek={(newTime) => setCurrentTime(newTime)}
      />

      {/* Interactive 90s Fan Postcards & Love Notes */}
      <InteractiveLoveNotes />

      {/* Hidden YouTube Player Controller */}
      <YouTubeAudioController
        videoId={currentTrack.youtubeId}
        startSeconds={currentTrack.startSeconds || 0}
        isPlaying={isPlaying}
        volume={volume}
        onTimeUpdate={(curr, dur) => {
          setCurrentTime(curr);
          if (dur > 0) setDuration(dur);
        }}
        onEnded={handleNextTrack}
      />

      {/* Bottom Fixed Glassmorphism Music Player */}
      <GlassMusicPlayer
        currentTrack={currentTrack}
        isPlaying={isPlaying}
        onTogglePlay={handleTogglePlay}
        onPrevTrack={handlePrevTrack}
        onNextTrack={handleNextTrack}
        currentTime={currentTime}
        duration={duration}
        onSeek={(newTime) => setCurrentTime(newTime)}
        volume={volume}
        onVolumeChange={(vol) => setVolume(vol)}
        tracks={TRACKS}
        onSelectTrack={handleSelectTrack}
        onOpenLyrics={() => setIsLyricsOpen(true)}
      />

      {/* Karaoke Lyrics Modal */}
      <LyricsModal
        track={currentTrack}
        isOpen={isLyricsOpen}
        onClose={() => setIsLyricsOpen(false)}
      />

      {/* Footer Vintage Copyright */}
      <footer className="relative z-10 text-center py-6 text-xs font-tech text-amber-300/60 border-t border-rose-500/10 max-w-4xl mx-auto mt-12 px-4">
        <p>HITS OF UDIT NARAYAN • 90s BOLLYWOOD NOSTALGIA ARCHIVE</p>
        <p className="mt-1 text-[11px] font-handwriting text-rose-300/80">
          Dedicated to the golden era of T-Series Cassettes, Radio Ceylon, and Nataraj Pencils.
        </p>
      </footer>

    </div>
  );
}
