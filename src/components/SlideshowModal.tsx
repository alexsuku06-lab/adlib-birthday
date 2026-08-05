import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Play, Pause, MapPin, Calendar, Heart } from 'lucide-react';
import { MemoryPhoto } from '../types';

interface SlideshowModalProps {
  memories: MemoryPhoto[];
  friendName: string;
  onClose: () => void;
}

export const SlideshowModal: React.FC<SlideshowModalProps> = ({ memories, friendName, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying || memories.length === 0) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % memories.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [isPlaying, memories.length]);

  if (memories.length === 0) return null;

  const currentMem = memories[currentIndex];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % memories.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + memories.length) % memories.length);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950 text-white flex flex-col justify-between p-4 sm:p-8 animate-in fade-in duration-300">
      {/* Top Header */}
      <div className="flex items-center justify-between z-10">
        <div className="space-y-0.5">
          <h3 className="font-bold text-sm sm:text-base text-rose-300 flex items-center gap-2">
            <span>{friendName}'s Memory Slideshow</span>
            <span className="text-xs text-slate-400">({currentIndex + 1} / {memories.length})</span>
          </h3>
          <p className="text-xs text-slate-400">Memories over time</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold backdrop-blur-md"
          >
            {isPlaying ? <Pause className="w-4 h-4 text-amber-300" /> : <Play className="w-4 h-4 text-emerald-400" />}
            <span>{isPlaying ? 'Pause' : 'Autoplay'}</span>
          </button>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Slide Image */}
      <div className="relative flex-1 my-4 flex items-center justify-center overflow-hidden rounded-3xl">
        <img
          key={currentMem.id}
          src={currentMem.url}
          alt={currentMem.title}
          className="max-h-[70vh] w-auto max-w-full object-contain rounded-2xl shadow-2xl animate-in zoom-in-95 fade-in duration-500"
          referrerPolicy="no-referrer"
        />

        {/* Prev / Next Arrows */}
        <button
          onClick={handlePrev}
          className="absolute left-4 p-3 rounded-2xl bg-slate-900/60 hover:bg-slate-900 text-white backdrop-blur-md transition-all hover:scale-105"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button
          onClick={handleNext}
          className="absolute right-4 p-3 rounded-2xl bg-slate-900/60 hover:bg-slate-900 text-white backdrop-blur-md transition-all hover:scale-105"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Slide Info Footer */}
      <div className="max-w-xl mx-auto w-full bg-slate-900/80 backdrop-blur-md border border-slate-800 p-4 rounded-2xl space-y-2 text-center">
        <div className="flex items-center justify-center gap-2">
          <span className="px-2.5 py-0.5 rounded-md bg-rose-500/20 text-rose-300 text-xs font-bold border border-rose-500/30">
            {currentMem.tag}
          </span>
          <h4 className="font-bold text-base text-white">{currentMem.title}</h4>
        </div>
        <p className="text-slate-300 text-xs leading-relaxed italic max-w-md mx-auto">"{currentMem.caption}"</p>

        <div className="flex items-center justify-center gap-4 text-xs text-slate-400 pt-1">
          <span className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-indigo-400" />
            {currentMem.date}
          </span>
          {currentMem.location && (
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-rose-400" />
              {currentMem.location}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
