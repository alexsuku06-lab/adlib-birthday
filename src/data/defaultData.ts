import { FriendProfile, MemoryPhoto, BirthdayWish, Milestone, ThemeOption, SZATrack } from '../types';

import heroBannerImg from '../assets/images/birthday_hero_banner_1785652000012.jpg';
import cakeImg from '../assets/images/birthday_cake_candles_1785652014140.jpg';

import memLookout from '../assets/images/memory_mountain_lookout_1785833866363.jpg';
import memNightCafe from '../assets/images/memory_night_cafe_1785833908223.jpg';
import memChildhoodMothers from '../assets/images/memory_twilight_moon_1785671952360_1785834461016.jpg';
export { cakeImg };

export const defaultFriendProfile: FriendProfile = {
  name: "Aldib",
  nickname: "Aldi",
  birthDate: "2006-08-07",
  age: 20,
  heroBannerUrl: heroBannerImg,
  avatarUrl: memLookout,
  specialLetter: "Happy Birthday to my incredible best friend Aldib! 🎉 Words can't describe how grateful I am for all the laughs, late-night talks, road trips, and endless memories we've shared over the years. You bring so much joy and light to everyone around you. May this new year of life bring you boundless happiness, thrilling adventures, and everything your heart desires!",
  favQuote: "Life is meant for good friends and great adventures.",
  hobbies: ["Photography", "Road Trips", "Coffee Tasting", "Music Festivals"]
};

export const defaultMemories: MemoryPhoto[] = [
  {
    id: "mem-1",
    url: memLookout,
    title: "Mountain View Sunset Lookout",
    caption: "Golden hour sunset vibes standing together at the mountain lookout point.",
    date: "December 2024",
    location: "Highland Peak",
    tag: "Travel",
    favorite: true,
  },
  {
    id: "mem-2",
    url: memChildhoodMothers,
    title: "Childhood Memories Together",
    caption: "A nostalgic throwback with our loving moms sitting together on the steps.",
    date: "Throwback",
    location: "Home Sweet Home",
    tag: "Milestone",
    favorite: true,
  },
  {
    id: "mem-3",
    url: memNightCafe,
    title: "Festive Night at Garden Cafe",
    caption: "Good vibes under colorful prayer flags and fairy lights with great company.",
    date: "January 2025",
    location: "Courtyard Cafe",
    tag: "Fun",
    favorite: true,
  }
];

export const defaultWishes: BirthdayWish[] = [
  {
    id: "wish-1",
    author: "Alex sukubhatu",
    message: "Happy Birthday Aldib! Wishing you a year filled with endless laughter, successful adventures, and tasty coffee! ☕✨",
    badge: "🎉 Party Time",
    date: "Today at 9:30 AM",
    likes: 5,
  },
  {
    id: "wish-2",
    author: "Anshu khadka",
    message: "Keep shining bright! Blessed to have you as a friend. Let's celebrate big time tonight! 🥂",
    badge: "🎁 Bestie",
    date: "Today at 10:15 AM",
    likes: 8,
  },
  {
    id: "wish-3",
    author: "Alex & Anshu",
    message: "Happy Birthday sweetheart! So proud of the amazing person you've become. Hugs & kisses! ❤️",
    badge: "💖 Friend Love",
    date: "Today at 11:00 AM",
    likes: 4,
  }
];

export const defaultMilestones: Milestone[] = [
  {
    id: "m-1",
    year: "2018",
    title: "The First Day We Met",
    description: "Met in orientation week and bonded instantly over our mutual love for music and pizza.",
    iconName: "Sparkles",
  },
  {
    id: "m-2",
    year: "2020",
    title: "First Epic Cross-Country Trip",
    description: "Packed a hatchback and drove 1,200 miles with zero plan, surviving on snacks & laughter.",
    iconName: "Compass",
  },
  {
    id: "m-3",
    year: "2022",
    title: "Graduation & New Beginnings",
    description: "Celebrated academic milestones and cheered each other into our career journeys.",
    iconName: "GraduationCap",
  },
  {
    id: "m-4",
    year: "2024 & Beyond",
    title: "Unstoppable Friendship",
    description: "Still making memories, conquering goals, and celebrating life together!",
    iconName: "Heart",
  },
];

export const themeOptions: ThemeOption[] = [
  {
    id: 'roseGold',
    name: 'Rose Gold & Champagne',
    bgGradient: 'bg-gradient-to-br from-rose-50 via-amber-50 to-pink-100',
    cardBg: 'bg-white/80 border-rose-100 shadow-sm',
    accentColor: 'bg-rose-500 hover:bg-rose-600 text-white',
    badgeBg: 'bg-rose-100 text-rose-800 border-rose-200',
    textColor: 'text-rose-950',
  },
  {
    id: 'midnightGold',
    name: 'Midnight Gold & Stars',
    bgGradient: 'bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-slate-100',
    cardBg: 'bg-slate-900/80 border-slate-800 shadow-lg text-slate-100',
    accentColor: 'bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold',
    badgeBg: 'bg-amber-400/20 text-amber-300 border-amber-400/30',
    textColor: 'text-slate-100',
  },
  {
    id: 'vibrantParty',
    name: 'Vibrant Birthday Confetti',
    bgGradient: 'bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50',
    cardBg: 'bg-white/90 border-purple-100 shadow-md',
    accentColor: 'bg-indigo-600 hover:bg-indigo-700 text-white',
    badgeBg: 'bg-purple-100 text-purple-800 border-purple-200',
    textColor: 'text-indigo-950',
  },
  {
    id: 'pastelDream',
    name: 'Pastel Dream Cloud',
    bgGradient: 'bg-gradient-to-br from-teal-50 via-sky-50 to-indigo-50',
    cardBg: 'bg-white/85 border-sky-100 shadow-sm',
    accentColor: 'bg-teal-600 hover:bg-teal-700 text-white',
    badgeBg: 'bg-teal-100 text-teal-800 border-teal-200',
    textColor: 'text-teal-950',
  },
];

export const defaultSZATracks: SZATrack[] = [
  {
    id: 'sza-1',
    artist: 'SZA',
    title: 'Snooze',
    album: 'SOS',
    year: '2022',
    duration: '3:21',
    coverUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80',
    favoriteLyric: "I can't lose when I'm with you, how can I snooze and miss the moment?",
    vibes: 'Chill • Sunset Roadtrip • Best Friends',
    audioFreqs: [329.63, 392.00, 440.00, 523.25, 440.00, 392.00],
    audioUrl: 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=lofi-chill-medium-112199.mp3',
    spotifyUrl: 'https://open.spotify.com/track/4iJyo33RrgUpR38K9A3j2s',
    youtubeUrl: 'https://www.youtube.com/watch?v=v215O4qOBA4',
    youtubeEmbedId: 'v215O4qOBA4',
    spotifyTrackId: '4iJyo33RrgUpR38K9A3j2s',
  },
  {
    id: 'sza-2',
    artist: 'SZA',
    title: 'Kill Bill',
    album: 'SOS',
    year: '2022',
    duration: '2:33',
    coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=80',
    favoriteLyric: "I did it all for love... I might kill my ex, not the best idea!",
    vibes: 'Iconic • High Energy • Late Night Singalong',
    audioFreqs: [440.00, 493.88, 523.25, 587.33, 523.25, 493.88],
    audioUrl: 'https://cdn.pixabay.com/download/audio/2022/03/15/audio_c8c8a70513.mp3?filename=pop-summer-beat-10255.mp3',
    spotifyUrl: 'https://open.spotify.com/track/1QrgL3Z85AUtR92f9339R5',
    youtubeUrl: 'https://www.youtube.com/watch?v=MSrVJ2L_i20',
    youtubeEmbedId: 'MSrVJ2L_i20',
    spotifyTrackId: '1QrgL3Z85AUtR92f9339R5',
  },
  {
    id: 'sza-3',
    artist: 'SZA',
    title: 'Saturn',
    album: 'Saturn - Single',
    year: '2024',
    duration: '3:06',
    coverUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80',
    favoriteLyric: "Find a little peace of mind... life is better on Saturn.",
    vibes: 'Dreamy • Cosmic • Starry Night Vibes',
    audioFreqs: [261.63, 329.63, 392.00, 523.25, 392.00, 329.63],
    audioUrl: 'https://cdn.pixabay.com/download/audio/2022/11/06/audio_c0c3260783.mp3?filename=ambient-space-dream-125010.mp3',
    spotifyUrl: 'https://open.spotify.com/track/139C4L7iJmmeX9q3m4kR8w',
    youtubeUrl: 'https://www.youtube.com/watch?v=_2M-v7cKByo',
    youtubeEmbedId: '_2M-v7cKByo',
    spotifyTrackId: '139C4L7iJmmeX9q3m4kR8w',
  },
  {
    id: 'sza-4',
    artist: 'SZA',
    title: 'Good Days',
    album: 'SOS',
    year: '2020',
    duration: '4:39',
    coverUrl: 'https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?auto=format&fit=crop&w=800&q=80',
    favoriteLyric: "Gotta get a hold of hand full of hope, always inside me Good Days...",
    vibes: 'Uplifting • Pure Good Energy • Sunshine',
    audioFreqs: [349.23, 440.00, 523.25, 659.25, 523.25, 440.00],
    audioUrl: 'https://cdn.pixabay.com/download/audio/2022/10/14/audio_993f486445.mp3?filename=sunny-day-rnb-chill-12345.mp3',
    spotifyUrl: 'https://open.spotify.com/track/3YBO96z27P9XWb591b3R5G',
    youtubeUrl: 'https://www.youtube.com/watch?v=2P8wYkXyD-M',
    youtubeEmbedId: '2P8wYkXyD-M',
    spotifyTrackId: '3YBO96z27P9XWb591b3R5G',
  },
  {
    id: 'sza-5',
    artist: 'SZA',
    title: 'The Weekend',
    album: 'Ctrl',
    year: '2017',
    duration: '4:32',
    coverUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80',
    favoriteLyric: "Bright ideas, bad decisions... making memories that last forever.",
    vibes: 'Classic SZA • Smooth R&B • Unstoppable',
    audioFreqs: [293.66, 349.23, 440.00, 523.25, 440.00, 349.23],
    audioUrl: 'https://cdn.pixabay.com/download/audio/2021/08/09/audio_8817a5e9bb.mp3?filename=smooth-rnb-groove-8423.mp3',
    spotifyUrl: 'https://open.spotify.com/track/6gBFPU22C19R9339M18k2R',
    youtubeUrl: 'https://www.youtube.com/watch?v=a9aQ42uGz3g',
    youtubeEmbedId: 'a9aQ42uGz3g',
    spotifyTrackId: '6gBFPU22C19R9339M18k2R',
  },
];

