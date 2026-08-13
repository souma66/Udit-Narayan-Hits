import React, { useState, useEffect } from 'react';
import { RADIO_MEMORIES } from '../data/udithits';
import { soundEffects } from '../utils/soundEffects';
import { Heart, Send, Sparkles, Radio, MessageSquare, Flame } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Petal {
  id: number;
  x: number;
  y: number;
  size: number;
  rotation: number;
  symbol: string;
}

export const InteractiveLoveNotes: React.FC = () => {
  const [petals, setPetals] = useState<Petal[]>([]);
  const [customNote, setCustomNote] = useState('');
  const [userDedicationList, setUserDedicationList] = useState(RADIO_MEMORIES);
  const [showDedicationForm, setShowDedicationForm] = useState(false);

  // Trigger floating rose petal / heart shower animation
  const triggerLoveShower = (clientX?: number, clientY?: number) => {
    soundEffects.playLoveChime();

    const startX = clientX || window.innerWidth / 2;
    const startY = clientY || window.innerHeight / 2;

    const newPetals: Petal[] = [];
    const symbols = ['🌹', '❤️', '💖', '✨', '🌸', '🎶'];

    for (let i = 0; i < 18; i++) {
      newPetals.push({
        id: Date.now() + i,
        x: startX + (Math.random() - 0.5) * 200,
        y: startY + (Math.random() - 0.5) * 100,
        size: Math.random() * 20 + 16,
        rotation: Math.random() * 360,
        symbol: symbols[Math.floor(Math.random() * symbols.length)]
      });
    }

    setPetals((prev) => [...prev, ...newPetals]);

    // Cleanup after animation completes
    setTimeout(() => {
      setPetals((prev) => prev.filter((p) => !newPetals.includes(p)));
    }, 2500);
  };

  // Keyboard shortcut 'L' for Love Shower
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'l' || e.key === 'L') {
        triggerLoveShower();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleAddDedication = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customNote.trim()) return;

    triggerLoveShower();

    const newMemory = {
      id: 'usr-' + Date.now(),
      author: 'A 90s Fan',
      city: 'India',
      year: '2026 / 1998 Nostalgia',
      message: customNote.trim(),
      tag: 'Radio Dedication'
    };

    setUserDedicationList([newMemory, ...userDedicationList]);
    setCustomNote('');
    setShowDedicationForm(false);
  };

  return (
    <section className="relative z-10 my-8 max-w-5xl mx-auto px-4">
      {/* Floating Petal / Heart Canvas Layer */}
      <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
        <AnimatePresence>
          {petals.map((p) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 1, scale: 0.5, x: p.x, y: p.y, rotate: p.rotation }}
              animate={{
                opacity: 0,
                scale: 1.4,
                y: p.y - 180 - Math.random() * 100,
                x: p.x + (Math.random() - 0.5) * 150,
                rotate: p.rotation + 180
              }}
              transition={{ duration: 2.2, ease: 'easeOut' }}
              className="absolute text-2xl filter drop-shadow-lg"
              style={{ fontSize: `${p.size}px` }}
            >
              {p.symbol}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Main Section Card */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-rose-500/20 shadow-2xl relative">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-rose-500/20">
          <div>
            <span className="text-xs font-tech text-amber-300 tracking-wider flex items-center gap-1.5 uppercase font-bold">
              <Radio className="w-3.5 h-3.5 text-rose-400" />
              Radio Purani Jeans • Fan Postcards & Memories
            </span>
            <h2 className="text-2xl sm:text-3xl font-heading text-rose-100 font-bold mt-1">
              Love Letters & 90s Radio Dedications
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={(e) => triggerLoveShower(e.clientX, e.clientY)}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 text-white font-tech text-xs font-bold border border-rose-400 shadow-[0_0_15px_rgba(225,29,72,0.4)] transition-all flex items-center gap-2 active:scale-95"
            >
              <Heart className="w-4 h-4 fill-white animate-pulse" />
              PRESS 'L' OR CLICK FOR LOVE SHOWER 🌹
            </button>
          </div>
        </div>

        {/* Grid of Fan Memories */}
        <div className="grid grid-[#220px] sm:grid-cols-2 gap-4 my-4">
          {userDedicationList.map((mem) => (
            <div
              key={mem.id}
              className="bg-neutral-900/80 p-4 rounded-2xl border border-rose-500/20 hover:border-amber-500/40 transition-all hover:bg-neutral-900 shadow-md group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-amber-500/10 to-transparent rounded-bl-2xl"></div>
              
              <div className="flex items-center justify-between text-xs font-tech text-amber-300 mb-2">
                <span className="font-bold text-rose-300 flex items-center gap-1">
                  <MessageSquare className="w-3 h-3 text-rose-400" />
                  {mem.author} ({mem.city})
                </span>
                <span className="px-2 py-0.5 rounded bg-rose-950 text-rose-200 border border-rose-500/30 text-[10px]">
                  {mem.year}
                </span>
              </div>

              <p className="text-sm font-handwriting text-slate-200 text-lg leading-snug my-1">
                "{mem.message}"
              </p>

              <div className="mt-2 text-[10px] font-tech text-amber-400/80 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-400" />
                <span>TAG: {mem.tag}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Dedication Form Toggle */}
        {!showDedicationForm ? (
          <div className="mt-6 text-center">
            <button
              onClick={() => setShowDedicationForm(true)}
              className="px-6 py-2.5 rounded-xl bg-amber-950/80 hover:bg-amber-900 text-amber-200 font-tech text-xs font-bold border border-amber-500/30 shadow transition-all flex items-center gap-2 mx-auto"
            >
              <Flame className="w-4 h-4 text-amber-400" />
              WRITE YOUR OWN 90s SONG DEDICATION
            </button>
          </div>
        ) : (
          <form onSubmit={handleAddDedication} className="mt-6 bg-neutral-950/90 p-5 rounded-2xl border border-rose-500/30">
            <h4 className="text-sm font-tech text-amber-300 font-bold mb-2">
              💌 WRITE A NOSTALGIC MEMORY OR DEDICATION
            </h4>
            <textarea
              value={customNote}
              onChange={(e) => setCustomNote(e.target.value)}
              placeholder="e.g. Dedicated 'Pehla Nasha' to my high school batchmates..."
              className="w-full bg-neutral-900 border border-neutral-700 rounded-xl p-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-rose-500 font-handwriting text-lg"
              rows={3}
            />
            <div className="mt-3 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowDedicationForm(false)}
                className="px-4 py-1.5 rounded-lg bg-neutral-800 text-slate-300 text-xs font-tech"
              >
                CANCEL
              </button>
              <button
                type="submit"
                className="px-5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-tech font-bold flex items-center gap-1.5 shadow"
              >
                <Send className="w-3.5 h-3.5" />
                SEND DEDICATION
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};
