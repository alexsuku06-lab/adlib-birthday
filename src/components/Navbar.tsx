import React, { useState } from 'react';
import { Cake, Music, Share2, Palette, Settings, Tv, VolumeX, Check } from 'lucide-react';
import { ThemeMode, ThemeOption } from '../types';
import { themeOptions } from '../data/defaultData';
import { birthdayAudio, triggerSingleBurst } from '../utils/audio';

interface NavbarProps {
  friendName: string;
  currentTheme: ThemeMode;
  onSelectTheme: (theme: ThemeMode) => void;
  onOpenCustomize: () => void;
  onOpenSlideshow: () => void;
  onOpenLetter: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  friendName,
  currentTheme,
  onSelectTheme,
  onOpenCustomize,
  onOpenSlideshow,
  onOpenLetter,
}) => {
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showThemeMenu, setShowThemeMenu] = useState(false);

  const handleMusicToggle = () => {
    const started = birthdayAudio.playMelody(() => setIsPlayingMusic(false));
    setIsPlayingMusic(started);
    if (started) {
      triggerSingleBurst();
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    triggerSingleBurst();
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-white/70 border-b border-slate-200/80 shadow-2xs transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2">
        {/* Brand logo & friend title */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-pink-500 to-rose-500 text-white flex items-center justify-center shadow-sm">
            <Cake className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h1 className="font-bold text-slate-900 text-sm sm:text-base leading-tight flex items-center gap-1.5">
              <span>{friendName}'s Birthday</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 font-medium">Special Edition</span>
            </h1>
            <p className="text-xs text-slate-500 hidden sm:block">Celebration & Memories</p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          {/* Audio Synthesizer Music Toggle */}
          <button
            id="play-music-btn"
            onClick={handleMusicToggle}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
              isPlayingMusic
                ? 'bg-rose-500 text-white shadow-sm animate-pulse'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
            title="Play Happy Birthday Tune"
          >
            {isPlayingMusic ? <VolumeX className="w-4 h-4" /> : <Music className="w-4 h-4 text-rose-500" />}
            <span className="hidden md:inline">{isPlayingMusic ? 'Stop Music' : 'Play Tune'}</span>
          </button>

          {/* Slideshow Button */}
          <button
            id="slideshow-btn"
            onClick={onOpenSlideshow}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-medium transition-colors"
            title="Photo Slideshow Mode"
          >
            <Tv className="w-4 h-4 text-indigo-600" />
            <span className="hidden md:inline">Slideshow</span>
          </button>

          {/* Theme Selector Dropdown */}
          <div className="relative">
            <button
              id="theme-dropdown-btn"
              onClick={() => setShowThemeMenu(!showThemeMenu)}
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
              title="Change Theme"
            >
              <Palette className="w-4 h-4 text-amber-600" />
            </button>

            {showThemeMenu && (
              <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-200 p-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                <div className="text-xs font-semibold text-slate-400 px-3 py-1.5 uppercase tracking-wider">
                  Select Theme Style
                </div>
                {themeOptions.map((theme: ThemeOption) => (
                  <button
                    key={theme.id}
                    onClick={() => {
                      onSelectTheme(theme.id);
                      setShowThemeMenu(false);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium flex items-center justify-between transition-colors ${
                      currentTheme === theme.id ? 'bg-rose-50 text-rose-700 font-semibold' : 'hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <span>{theme.name}</span>
                    {currentTheme === theme.id && <Check className="w-3.5 h-3.5 text-rose-600" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Customize Friend Info */}
          <button
            id="customize-info-btn"
            onClick={onOpenCustomize}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
            title="Edit Friend Details"
          >
            <Settings className="w-4 h-4 text-slate-600" />
          </button>

          {/* Share App Link */}
          <button
            id="share-app-btn"
            onClick={handleShare}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white text-xs sm:text-sm font-semibold shadow-xs transition-all active:scale-95"
          >
            <Share2 className="w-4 h-4" />
            <span>{copied ? 'Copied!' : 'Share'}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
