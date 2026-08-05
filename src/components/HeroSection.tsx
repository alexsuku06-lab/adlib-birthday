import React, { useState, useEffect } from 'react';
import { Sparkles, Heart, Gift, PartyPopper, Mail, Quote, Calendar, Upload } from 'lucide-react';
import { FriendProfile } from '../types';
import { triggerPartyConfetti } from '../utils/audio';

interface HeroSectionProps {
  friend: FriendProfile;
  onOpenLetter: () => void;
  onOpenCake: () => void;
  onUpdateAvatar?: (newAvatarUrl: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ friend, onOpenLetter, onOpenCake, onUpdateAvatar }) => {
  const [daysUntil, setDaysUntil] = useState<number>(0);

  useEffect(() => {
    const calculateCountdown = () => {
      const today = new Date();
      const birth = new Date(friend.birthDate);
      const nextBday = new Date(today.getFullYear(), birth.getMonth(), birth.getDate());

      if (today > nextBday && today.getDate() !== birth.getDate()) {
        nextBday.setFullYear(today.getFullYear() + 1);
      }

      const diffTime = nextBday.getTime() - today.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      setDaysUntil(diffDays >= 0 ? diffDays : 0);
    };

    calculateCountdown();
  }, [friend.birthDate]);

  const handleConfettiClick = () => {
    triggerPartyConfetti();
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && onUpdateAvatar) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          onUpdateAvatar(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const displayAvatar = friend.avatarUrl || friend.heroBannerUrl;

  return (
    <section className="relative rounded-3xl overflow-hidden bg-slate-900 text-white shadow-xl border border-slate-800">
      {/* Background Banner Image with gradient overlay */}
      <div className="absolute inset-0 z-0 opacity-30">
        <img
          src={friend.heroBannerUrl}
          alt="Birthday Celebration Banner"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-slate-950/30" />
      </div>

      {/* Main Content Layout */}
      <div className="relative z-10 p-6 sm:p-10 lg:p-12 space-y-8">
        {/* Top Tag & Birthday Badge */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-rose-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Official Celebration Hub</span>
          </div>

          <div className="flex items-center gap-2 text-xs font-medium text-slate-300 bg-slate-900/60 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-slate-700/60">
            <Calendar className="w-3.5 h-3.5 text-indigo-400" />
            <span>Birth Date: {new Date(friend.birthDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}</span>
          </div>
        </div>

        {/* Grid with Birthday Profile Card & Greeting */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Birthday Person Photo Card */}
          <div className="lg:col-span-4 flex flex-col items-center">
            <div className="relative group w-48 h-48 sm:w-56 sm:h-56 rounded-3xl overflow-hidden border-4 border-white/20 shadow-2xl bg-slate-800">
              <img
                src={displayAvatar}
                alt={friend.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                referrerPolicy="no-referrer"
              />

              {/* Birthday Badge */}
              <div className="absolute bottom-2 right-2 bg-gradient-to-r from-amber-400 to-rose-500 text-slate-950 text-[10px] font-black px-2.5 py-1 rounded-full shadow-md flex items-center gap-1">
                <Heart className="w-3 h-3 fill-current" />
                <span>Birthday Star</span>
              </div>
            </div>

            {/* Quick Upload Button below Photo */}
            <label className="mt-3 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-semibold text-white cursor-pointer transition-all active:scale-95 shadow-sm">
              <Upload className="w-3.5 h-3.5 text-amber-300" />
              <span>Put Your Photo Here</span>
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
              />
            </label>
          </div>

          {/* Center Main Celebration Greeting */}
          <div className="lg:col-span-8 space-y-5 text-center lg:text-left">
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Happy Birthday, <span className="bg-gradient-to-r from-rose-300 via-amber-200 to-pink-300 bg-clip-text text-transparent">{friend.name}!</span> 🎉
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-light">
              Turning <strong className="text-amber-300 font-bold">{friend.age}</strong> today! Here's to another incredible year of friendship, unforgettable adventures, and endless happiness.
            </p>

            {/* Hobbies / Traits Chips */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-1">
              {friend.hobbies.map((hobby, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-slate-200 border border-white/10 backdrop-blur-xs"
                >
                  ✨ {hobby}
                </span>
              ))}
            </div>

            {/* Interactive Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-3">
              <button
                id="pop-confetti-btn"
                onClick={handleConfettiClick}
                className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-amber-400 to-rose-500 hover:from-amber-500 hover:to-rose-600 text-slate-950 font-bold text-sm shadow-lg hover:shadow-rose-500/20 transition-all active:scale-95"
              >
                <PartyPopper className="w-5 h-5 text-slate-950" />
                <span>Throw Party Confetti!</span>
              </button>

              <button
                id="read-letter-btn"
                onClick={onOpenLetter}
                className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-white/15 hover:bg-white/25 text-white font-semibold text-sm backdrop-blur-md border border-white/20 transition-all"
              >
                <Mail className="w-4 h-4 text-pink-300" />
                <span>Read Birthday Letter</span>
              </button>

              <button
                id="blow-candles-hero-btn"
                onClick={onOpenCake}
                className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-indigo-600/80 hover:bg-indigo-600 text-white font-semibold text-sm backdrop-blur-md border border-indigo-400/30 transition-all"
              >
                <Gift className="w-4 h-4 text-amber-300" />
                <span>Virtual Cake & Candle</span>
              </button>
            </div>
          </div>
        </div>

        {/* Favorite Quote Banner */}
        {friend.favQuote && (
          <div className="pt-3 border-t border-white/10 flex items-start gap-3 text-slate-300 italic text-sm">
            <Quote className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <span>"{friend.favQuote}"</span>
          </div>
        )}
      </div>
    </section>
  );
};

