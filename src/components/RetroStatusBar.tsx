import React, { useState, useEffect } from 'react';
import { soundEffects } from '../utils/soundEffects';
import { Radio, Keyboard, Clock, Volume2 } from 'lucide-react';

export const RetroStatusBar: React.FC = () => {
  const [timeStr, setTimeStr] = useState('');
  const [station, setStation] = useState('93.5 FM PURANI JEANS');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(
        now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
      );
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleStationChange = (newStation: string) => {
    soundEffects.playRadioStatic(0.25);
    setStation(newStation);
  };

  return (
    <div className="relative z-10 max-w-5xl mx-auto px-4 mt-2">
      <div className="glass-panel rounded-xl px-4 py-2 flex flex-wrap items-center justify-between gap-2 text-xs font-tech text-amber-300/80 border border-amber-500/20">
        
        {/* Live Station Tuning */}
        <div className="flex items-center gap-2">
          <Radio className="w-4 h-4 text-rose-400 animate-pulse" />
          <span className="font-bold text-amber-200">TUNED: {station}</span>
          <div className="hidden sm:flex items-center gap-1 ml-2">
            {['93.5 FM', 'MIRCHI 98.3', 'CEYLON 10PM'].map((st) => (
              <button
                key={st}
                onClick={() => handleStationChange(st)}
                className={`px-2 py-0.5 rounded text-[10px] border transition-all ${
                  station.includes(st)
                    ? 'bg-rose-950 text-rose-300 border-rose-500/40 font-bold'
                    : 'bg-neutral-900 text-neutral-400 border-neutral-800 hover:text-neutral-200'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {/* Keyboard Shortcuts Helper */}
        <div className="hidden md:flex items-center gap-3 text-[11px] text-slate-300">
          <span className="flex items-center gap-1">
            <Keyboard className="w-3.5 h-3.5 text-amber-400" />
            <kbd className="px-1.5 py-0.5 rounded bg-neutral-800 border border-neutral-700 text-amber-300 font-mono text-[10px]">SPACE</kbd> Play
          </span>
          <span className="flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 rounded bg-neutral-800 border border-neutral-700 text-amber-300 font-mono text-[10px]">R</kbd> Pencil Rewind
          </span>
          <span className="flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 rounded bg-neutral-800 border border-neutral-700 text-amber-300 font-mono text-[10px]">L</kbd> Love Petals
          </span>
        </div>

        {/* Live Clock */}
        <div className="flex items-center gap-1.5 font-mono text-rose-400 font-bold">
          <Clock className="w-3.5 h-3.5 text-rose-400" />
          <span>{timeStr || '10:00:00 PM'}</span>
        </div>

      </div>
    </div>
  );
};
