/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BirthdayQuiz } from './components/BirthdayQuiz';
import { CakeCandleSection } from './components/CakeCandleSection';
import { WishesGuestbook } from './components/WishesGuestbook';
import { SZAMusicSection } from './components/SZAMusicSection';
import { CustomizeModal } from './components/CustomizeModal';
import { LetterModal } from './components/LetterModal';
import { SlideshowModal } from './components/SlideshowModal';

import { FriendProfile, MemoryPhoto, BirthdayWish, Milestone, ThemeMode, SZATrack } from './types';
import {
  defaultFriendProfile,
  defaultMemories,
  defaultWishes,
  defaultMilestones,
  defaultSZATracks,
  themeOptions,
} from './data/defaultData';

import { triggerPartyConfetti } from './utils/audio';
import { Sparkles, Heart } from 'lucide-react';

export default function App() {
  // LocalStorage state persistence
  const [friend, setFriend] = useState<FriendProfile>(() => {
    const saved = localStorage.getItem('bday_friend_profile');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.name === 'Alex') {
        parsed.name = 'Aldib';
        parsed.nickname = 'Aldi';
      }
      return parsed;
    }
    return defaultFriendProfile;
  });

  const [memories, setMemories] = useState<MemoryPhoto[]>(() => {
    const saved = localStorage.getItem('bday_memories');
    if (saved) {
      try {
        const parsed: MemoryPhoto[] = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          // Sync default memory properties to ensure new permanent assets and metadata are loaded
          return parsed.map((item) => {
            const matchedDefault = defaultMemories.find((d) => d.id === item.id);
            if (matchedDefault) {
              return {
                ...item,
                url: matchedDefault.url,
                title: matchedDefault.title,
                caption: matchedDefault.caption,
              };
            }
            return item;
          });
        }
      } catch (e) {
        console.error(e);
      }
    }
    return defaultMemories;
  });

  const [wishes, setWishes] = useState<BirthdayWish[]>(() => {
    const saved = localStorage.getItem('bday_wishes');
    if (saved) {
      try {
        const parsed: BirthdayWish[] = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          // Update default wishes if they have older author names
          return parsed.map((item) => {
            const matchedDefault = defaultWishes.find((d) => d.id === item.id);
            if (matchedDefault) {
              return {
                ...item,
                author: matchedDefault.author,
                message: matchedDefault.message,
                badge: matchedDefault.badge,
              };
            }
            return item;
          });
        }
      } catch (e) {
        console.error(e);
      }
    }
    return defaultWishes;
  });

  const [milestones, setMilestones] = useState<Milestone[]>(() => {
    const saved = localStorage.getItem('bday_milestones');
    return saved ? JSON.parse(saved) : defaultMilestones;
  });

  const [themeMode, setThemeMode] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('bday_theme_mode');
    return (saved as ThemeMode) || 'roseGold';
  });

  // Modal controls
  const [showCustomize, setShowCustomize] = useState(false);
  const [showLetter, setShowLetter] = useState(false);
  const [showSlideshow, setShowSlideshow] = useState(false);

  // Sync state to LocalStorage
  useEffect(() => {
    localStorage.setItem('bday_friend_profile', JSON.stringify(friend));
  }, [friend]);

  useEffect(() => {
    localStorage.setItem('bday_memories', JSON.stringify(memories));
  }, [memories]);

  useEffect(() => {
    localStorage.setItem('bday_wishes', JSON.stringify(wishes));
  }, [wishes]);

  useEffect(() => {
    localStorage.setItem('bday_milestones', JSON.stringify(milestones));
  }, [milestones]);

  useEffect(() => {
    localStorage.setItem('bday_theme_mode', themeMode);
  }, [themeMode]);

  // Handlers for Memory Gallery
  const handleAddMemory = (newMem: MemoryPhoto) => {
    setMemories([newMem, ...memories]);
  };

  const handleDeleteMemory = (id: string) => {
    setMemories(memories.filter((m) => m.id !== id));
  };

  const handleToggleFavorite = (id: string) => {
    setMemories(
      memories.map((m) => (m.id === id ? { ...m, favorite: !m.favorite } : m))
    );
  };

  // Handlers for Guestbook Wishes
  const handleAddWish = (wish: BirthdayWish) => {
    setWishes([wish, ...wishes]);
  };

  const handleLikeWish = (id: string) => {
    setWishes(
      wishes.map((w) => (w.id === id ? { ...w, likes: w.likes + 1 } : w))
    );
  };

  const handleDeleteWish = (id: string) => {
    setWishes(wishes.filter((w) => w.id !== id));
  };

  // Handlers for Milestones
  const handleAddMilestone = (newM: Milestone) => {
    setMilestones([...milestones, newM]);
  };

  const handleDeleteMilestone = (id: string) => {
    setMilestones(milestones.filter((m) => m.id !== id));
  };

  // Active theme configuration
  const currentThemeObj =
    themeOptions.find((t) => t.id === themeMode) || themeOptions[0];

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${currentThemeObj.bgGradient}`}>
      {/* Navbar Header */}
      <Navbar
        friendName={friend.name}
        currentTheme={themeMode}
        onSelectTheme={setThemeMode}
        onOpenCustomize={() => setShowCustomize(true)}
        onOpenSlideshow={() => setShowSlideshow(true)}
        onOpenLetter={() => setShowLetter(true)}
      />

      {/* Main Page Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-12">
        {/* Hero Celebration Banner */}
        <HeroSection
          friend={friend}
          onOpenLetter={() => setShowLetter(true)}
          onOpenCake={() => {
            const cakeElement = document.getElementById('cake-section');
            if (cakeElement) {
              cakeElement.scrollIntoView({ behavior: 'smooth' });
            }
          }}
          onUpdateAvatar={(newAvatarUrl) => setFriend((prev) => ({ ...prev, avatarUrl: newAvatarUrl }))}
        />

        {/* Interactive Birthday Quiz & Arcade */}
        <BirthdayQuiz friendName={friend.name} />

        {/* Interactive Candle Blowout & Wishes Section */}
        <div id="cake-section">
          <CakeCandleSection friendName={friend.name} />
        </div>

        {/* SZA Music Lounge Section */}
        <SZAMusicSection tracks={defaultSZATracks} friendName={friend.name} />

        {/* Guestbook Wishes & Notes */}
        <WishesGuestbook
          wishes={wishes}
          onAddWish={handleAddWish}
          onLikeWish={handleLikeWish}
          onDeleteWish={handleDeleteWish}
          friendName={friend.name}
        />
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200/60 py-8 bg-white/50 backdrop-blur-md mt-16 text-center text-xs text-slate-500 space-y-2">
        <div className="flex items-center justify-center gap-1 font-semibold text-slate-700">
          <span>Made with</span>
          <Heart className="w-3.5 h-3.5 text-rose-500 fill-current animate-pulse" />
          <span>for {friend.name}'s Birthday Celebration</span>
        </div>
        <p className="text-slate-400">
          Click <strong className="text-slate-600">Share</strong> at top right to send this app link to {friend.name}!
        </p>
      </footer>

      {/* Modals */}
      {showCustomize && (
        <CustomizeModal
          friend={friend}
          onSave={setFriend}
          onClose={() => setShowCustomize(false)}
        />
      )}

      {showLetter && (
        <LetterModal
          friendName={friend.name}
          letterText={friend.specialLetter}
          onClose={() => setShowLetter(false)}
        />
      )}

      {showSlideshow && (
        <SlideshowModal
          memories={memories}
          friendName={friend.name}
          onClose={() => setShowSlideshow(false)}
        />
      )}
    </div>
  );
}
