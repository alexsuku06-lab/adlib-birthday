export interface MemoryPhoto {
  id: string;
  url: string;
  title: string;
  caption: string;
  date: string;
  location?: string;
  tag: 'Travel' | 'Fun' | 'Celebration' | 'Milestone' | 'Everyday';
  favorite?: boolean;
}

export interface BirthdayWish {
  id: string;
  author: string;
  message: string;
  badge: string;
  date: string;
  likes: number;
}

export interface Milestone {
  id: string;
  year: string;
  title: string;
  description: string;
  iconName: string;
}

export interface FriendProfile {
  name: string;
  nickname: string;
  birthDate: string; // YYYY-MM-DD
  age: number;
  heroBannerUrl: string;
  avatarUrl?: string;
  specialLetter: string;
  favQuote: string;
  hobbies: string[];
}

export type ThemeMode = 'roseGold' | 'midnightGold' | 'vibrantParty' | 'pastelDream';

export interface ThemeOption {
  id: ThemeMode;
  name: string;
  bgGradient: string;
  cardBg: string;
  accentColor: string;
  badgeBg: string;
  textColor: string;
}

export interface SZATrack {
  id: string;
  artist?: string;
  title: string;
  album: string;
  year: string;
  duration: string;
  coverUrl: string;
  favoriteLyric: string;
  vibes: string;
  audioFreqs: number[];
  audioUrl?: string;
  spotifyUrl?: string;
  youtubeUrl?: string;
  youtubeEmbedId?: string;
  spotifyTrackId?: string;
}

