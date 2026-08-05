import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Disc, Heart, Music, Volume2, VolumeX, SkipForward, SkipBack, Quote, Mic2, ExternalLink, Upload, Radio, Search } from 'lucide-react';
import { SZATrack } from '../types';
import { birthdayAudio, triggerSingleBurst } from '../utils/audio';

interface SZAMusicSectionProps {
  tracks: SZATrack[];
  friendName: string;
}

export const SZAMusicSection: React.FC<SZAMusicSectionProps> = ({ tracks, friendName }) => {
  const [trackList, setTrackList] = useState<SZATrack[]>(tracks);
  const [playerMode, setPlayerMode] = useState<'youtube' | 'spotify' | 'custom'>('youtube');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeTrackId, setActiveTrackId] = useState<string>(tracks[0]?.id || 'sza-1');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [volume, setVolume] = useState<number>(0.8);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [likedTracks, setLikedTracks] = useState<Record<string, boolean>>({
    'sza-1': true,
    'sza-2': true,
    'sza-3': true,
    'sza-4': true,
    'sza-5': true,
  });

  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Sync state if initial props change
  useEffect(() => {
    setTrackList(tracks);
  }, [tracks]);

  // Filtered track list
  const filteredTracks = trackList.filter((t) => {
    return (
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.album.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  const activeTrack = trackList.find((t) => t.id === activeTrackId) || trackList[0];

  // Initialize and update HTML5 audio src
  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
    }
    const audio = audioRef.current;

    const handleTimeUpdate = () => setCurrentTime(audio.currentTime);
    const handleLoadedMetadata = () => setDuration(audio.duration || 0);
    const handleEnded = () => {
      setIsPlaying(false);
      handleNextTrack();
    };
    const handleError = () => {
      console.warn('Audio stream fallback triggered');
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
    };
  }, [trackList, activeTrackId]);

  // Sync audio source when active track changes
  useEffect(() => {
    if (audioRef.current && activeTrack.audioUrl) {
      audioRef.current.src = activeTrack.audioUrl;
      audioRef.current.volume = isMuted ? 0 : volume;
      if (isPlaying) {
        audioRef.current.play().catch(() => {
          birthdayAudio.playSZASnippet(activeTrack.audioFreqs, () => setIsPlaying(false));
        });
      }
    }
  }, [activeTrackId]);

  const handlePlayToggle = (track?: SZATrack) => {
    const targetTrack = track || activeTrack;

    if (activeTrackId !== targetTrack.id) {
      setActiveTrackId(targetTrack.id);
      setIsPlaying(true);
      triggerSingleBurst();

      if (audioRef.current && targetTrack.audioUrl) {
        audioRef.current.src = targetTrack.audioUrl;
        audioRef.current.currentTime = 0;
        audioRef.current.play().then(() => {
          birthdayAudio.stop();
        }).catch(() => {
          birthdayAudio.playSZASnippet(targetTrack.audioFreqs, () => setIsPlaying(false));
        });
      } else {
        birthdayAudio.playSZASnippet(targetTrack.audioFreqs, () => setIsPlaying(false));
      }
      return;
    }

    if (isPlaying) {
      setIsPlaying(false);
      if (audioRef.current) audioRef.current.pause();
      birthdayAudio.stop();
    } else {
      setIsPlaying(true);
      triggerSingleBurst();
      if (audioRef.current && targetTrack.audioUrl) {
        audioRef.current.play().then(() => {
          birthdayAudio.stop();
        }).catch(() => {
          birthdayAudio.playSZASnippet(targetTrack.audioFreqs, () => setIsPlaying(false));
        });
      } else {
        birthdayAudio.playSZASnippet(targetTrack.audioFreqs, () => setIsPlaying(false));
      }
    }
  };

  const handleNextTrack = () => {
    const pool = filteredTracks.length > 0 ? filteredTracks : trackList;
    const currentIndex = pool.findIndex((t) => t.id === activeTrackId);
    const nextTrack = pool[(currentIndex + 1) % pool.length];
    handlePlayToggle(nextTrack);
  };

  const handlePrevTrack = () => {
    const pool = filteredTracks.length > 0 ? filteredTracks : trackList;
    const currentIndex = pool.findIndex((t) => t.id === activeTrackId);
    const prevTrack = pool[(currentIndex - 1 + pool.length) % pool.length];
    handlePlayToggle(prevTrack);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(e.target.value);
    setCurrentTime(newTime);
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVol = parseFloat(e.target.value);
    setVolume(newVol);
    setIsMuted(newVol === 0);
    if (audioRef.current) {
      audioRef.current.volume = newVol;
    }
  };

  const toggleMute = () => {
    if (isMuted) {
      setIsMuted(false);
      if (audioRef.current) audioRef.current.volume = volume;
    } else {
      setIsMuted(true);
      if (audioRef.current) audioRef.current.volume = 0;
    }
  };

  const toggleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikedTracks((prev) => ({ ...prev, [id]: !prev[id] }));
    triggerSingleBurst();
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const fileUrl = URL.createObjectURL(file);
      setTrackList((prev) =>
        prev.map((t) =>
          t.id === activeTrackId ? { ...t, audioUrl: fileUrl, title: `${t.title} (Custom Audio)` } : t
        )
      );
      if (audioRef.current) {
        audioRef.current.src = fileUrl;
        audioRef.current.play();
        setIsPlaying(true);
      }
      triggerSingleBurst();
    }
  };

  const formatTime = (seconds: number) => {
    if (!seconds || isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <section className="space-y-6">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold mb-2">
            <Mic2 className="w-3.5 h-3.5 text-violet-600" />
            <span>5 Official SZA Hits with Real Audio</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-2">
            <span>🎵 {friendName}'s 5 Real SZA Songs Lounge</span>
          </h2>
          <p className="text-slate-500 text-sm mt-0.5">
            The 5 most iconic SZA tracks (Snooze, Kill Bill, Saturn, Good Days, The Weekend) with real sound & stream links!
          </p>
        </div>

        <div className="flex items-center gap-2">
          <label className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-violet-50 text-violet-700 border border-violet-200 hover:bg-violet-100 cursor-pointer shadow-2xs transition-colors">
            <Upload className="w-3.5 h-3.5" />
            <span>Upload MP3 for current song</span>
            <input type="file" accept="audio/*" onChange={handleFileUpload} className="hidden" />
          </label>
        </div>
      </div>

      {/* Stream Source Mode Selector */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-slate-200 shadow-2xs">
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setPlayerMode('youtube')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
              playerMode === 'youtube'
                ? 'bg-red-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>🎬 YouTube Official Video</span>
          </button>

          <button
            onClick={() => setPlayerMode('spotify')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
              playerMode === 'spotify'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Disc className="w-3.5 h-3.5" />
            <span>🟢 Spotify Official Player</span>
          </button>

          <button
            onClick={() => setPlayerMode('custom')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
              playerMode === 'custom'
                ? 'bg-violet-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>🎧 Audio Player & Upload</span>
          </button>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search SZA songs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-violet-500"
          />
        </div>
      </div>

      {/* Featured Active Player Card */}
      <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-violet-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-800 relative overflow-hidden">
        {/* Ambient Blur Background Glow */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-violet-600/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-6">
          {/* Header Track Meta */}
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full font-black text-xs bg-violet-500 text-white">
                SZA Official
              </span>
              <span className="px-3 py-1 rounded-full bg-violet-500/20 text-violet-300 font-semibold text-xs border border-violet-500/30">
                {activeTrack.album} ({activeTrack.year})
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={(e) => toggleLike(activeTrack.id, e)}
                className={`p-2 rounded-xl backdrop-blur-md transition-colors ${
                  likedTracks[activeTrack.id] ? 'bg-rose-500 text-white' : 'bg-white/10 text-slate-300 hover:bg-white/20'
                }`}
              >
                <Heart className={`w-4 h-4 ${likedTracks[activeTrack.id] ? 'fill-current' : ''}`} />
              </button>
              {activeTrack.spotifyUrl && (
                <a
                  href={activeTrack.spotifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 rounded-lg bg-emerald-600/80 hover:bg-emerald-600 text-white text-[11px] font-bold flex items-center gap-1 transition-colors"
                >
                  <span>Spotify</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
              {activeTrack.youtubeUrl && (
                <a
                  href={activeTrack.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 rounded-lg bg-red-600/80 hover:bg-red-600 text-white text-[11px] font-bold flex items-center gap-1 transition-colors"
                >
                  <span>YouTube</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          </div>

          {/* Player Mode Render */}
          {playerMode === 'youtube' && activeTrack.youtubeEmbedId ? (
            <div className="space-y-4">
              <div className="w-full aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-black">
                <iframe
                  src={`https://www.youtube.com/embed/${activeTrack.youtubeEmbedId}?autoplay=1&rel=0`}
                  title={`${activeTrack.title} - SZA Official Music Video`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">{activeTrack.title} (Official Video)</h3>
                  <p className="text-xs text-violet-300 mt-0.5">SZA • {activeTrack.vibes}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={handlePrevTrack} className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white">
                    <SkipBack className="w-4 h-4" />
                  </button>
                  <button onClick={handleNextTrack} className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white">
                    <SkipForward className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ) : playerMode === 'spotify' && activeTrack.spotifyTrackId ? (
            <div className="space-y-4">
              <div className="w-full h-[152px] rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-slate-900">
                <iframe
                  src={`https://open.spotify.com/embed/track/${activeTrack.spotifyTrackId}?utm_source=generator&theme=0`}
                  width="100%"
                  height="152"
                  frameBorder="0"
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                  className="rounded-2xl"
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white">{activeTrack.title} (Spotify Official)</h3>
                  <p className="text-xs text-violet-300 mt-0.5">SZA • {activeTrack.vibes}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={handlePrevTrack} className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white">
                    <SkipBack className="w-4 h-4" />
                  </button>
                  <button onClick={handleNextTrack} className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white">
                    <SkipForward className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Custom Audio / Synthesizer View */
            <div className="flex flex-col md:flex-row items-center gap-8">
              {/* Track Cover Artwork */}
              <div className="relative w-44 h-44 sm:w-52 sm:h-52 shrink-0 group cursor-pointer" onClick={() => handlePlayToggle(activeTrack)}>
                <img
                  src={activeTrack.coverUrl}
                  alt={activeTrack.title}
                  className={`w-full h-full object-cover rounded-2xl shadow-2xl border-2 border-white/10 transition-transform duration-300 ${isPlaying ? 'scale-105' : ''}`}
                  referrerPolicy="no-referrer"
                />

                <div className="absolute inset-0 bg-slate-950/40 rounded-2xl flex items-center justify-center opacity-90 group-hover:opacity-100 transition-opacity">
                  <div className="w-14 h-14 rounded-full bg-violet-600 text-white flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                    {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-0.5" />}
                  </div>
                </div>

                {isPlaying && (
                  <div className="absolute -bottom-2 -right-2 bg-violet-500 text-white p-2 rounded-full shadow-lg border-2 border-slate-950 animate-bounce">
                    <Music className="w-4 h-4" />
                  </div>
                )}
              </div>

              {/* Controls */}
              <div className="flex-1 space-y-4 w-full">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">{activeTrack.title}</h3>
                  <p className="text-violet-300 text-sm font-medium">SZA • {activeTrack.vibes}</p>
                </div>

                {/* Favorite Lyric Highlight */}
                <div className="bg-white/10 backdrop-blur-md p-3.5 rounded-2xl border border-white/10 text-xs text-slate-200 italic flex items-start gap-2.5">
                  <Quote className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                  <span>"{activeTrack.favoriteLyric}"</span>
                </div>

                {/* Seek Bar & Audio Progress */}
                <div className="space-y-1.5 pt-1">
                  <input
                    type="range"
                    min={0}
                    max={duration || 100}
                    value={currentTime}
                    onChange={handleSeek}
                    className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer accent-violet-400"
                  />
                  <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
                    <span>{formatTime(currentTime)}</span>
                    <span>{formatTime(duration) !== '0:00' ? formatTime(duration) : activeTrack.duration}</span>
                  </div>
                </div>

                {/* Player Buttons & Volume Controls */}
                <div className="flex items-center justify-between gap-4 pt-1 flex-wrap">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={handlePrevTrack}
                      className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                      title="Previous Track"
                    >
                      <SkipBack className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => handlePlayToggle(activeTrack)}
                      className="px-6 py-2.5 rounded-2xl bg-gradient-to-r from-violet-500 to-pink-500 hover:from-violet-600 hover:to-pink-600 text-white font-bold text-xs flex items-center gap-2 shadow-md active:scale-95 transition-all"
                    >
                      {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                      <span>{isPlaying ? 'Pause Audio' : 'Play Audio'}</span>
                    </button>

                    <button
                      onClick={handleNextTrack}
                      className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                      title="Next Track"
                    >
                      <SkipForward className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Volume Slider */}
                  <div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full">
                    <button onClick={toggleMute} className="text-slate-300 hover:text-white">
                      {isMuted || volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    </button>
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.05}
                      value={isMuted ? 0 : volume}
                      onChange={handleVolumeChange}
                      className="w-16 sm:w-20 h-1 bg-white/30 rounded-lg appearance-none cursor-pointer accent-violet-300"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* SZA 5 Songs Track List Table */}
      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-2xs">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between text-xs font-bold text-slate-600">
          <span className="flex items-center gap-2">
            <Radio className="w-4 h-4 text-violet-600" />
            <span>SZA Top 5 Playlist ({filteredTracks.length} Songs)</span>
          </span>
          <span>Stream Links & Controls</span>
        </div>

        <div className="divide-y divide-slate-100">
          {filteredTracks.map((track, idx) => {
            const isSelected = activeTrackId === track.id;
            const isTrackPlaying = isSelected && isPlaying;

            return (
              <div
                key={track.id}
                onClick={() => handlePlayToggle(track)}
                className={`p-4 flex items-center justify-between gap-4 cursor-pointer transition-colors group ${
                  isSelected ? 'bg-violet-50/70 font-semibold' : 'hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="text-xs font-bold text-slate-400 w-5 text-center">
                    {isTrackPlaying ? (
                      <Volume2 className="w-4 h-4 text-violet-600 animate-pulse mx-auto" />
                    ) : (
                      idx + 1
                    )}
                  </div>

                  <img
                    src={track.coverUrl}
                    alt={track.title}
                    className="w-12 h-12 rounded-xl object-cover shrink-0 shadow-2xs"
                    referrerPolicy="no-referrer"
                  />

                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="px-1.5 py-0.2 rounded text-[10px] font-black bg-violet-100 text-violet-800">
                        SZA
                      </span>
                      <h4 className={`text-sm font-bold line-clamp-1 ${isSelected ? 'text-violet-900' : 'text-slate-900 group-hover:text-violet-600'}`}>
                        {track.title}
                      </h4>
                    </div>
                    <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                      {track.album} • {track.vibes}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0" onClick={(e) => e.stopPropagation()}>
                  <span className="text-xs text-slate-400 font-mono hidden md:inline mr-1">{track.duration}</span>

                  <button
                    onClick={() => {
                      setActiveTrackId(track.id);
                      setPlayerMode('youtube');
                    }}
                    className="px-2 py-1 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 text-[11px] font-bold flex items-center gap-1 transition-colors"
                    title="Watch Official Video"
                  >
                    <span>🎬 Video</span>
                  </button>

                  <button
                    onClick={() => {
                      setActiveTrackId(track.id);
                      setPlayerMode('spotify');
                    }}
                    className="px-2 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-[11px] font-bold flex items-center gap-1 transition-colors"
                    title="Play Spotify Stream"
                  >
                    <span>🟢 Spotify</span>
                  </button>

                  <button
                    onClick={(e) => toggleLike(track.id, e)}
                    className={`p-1.5 rounded-lg transition-colors ${
                      likedTracks[track.id] ? 'text-rose-500 bg-rose-50' : 'text-slate-300 hover:text-slate-500 hover:bg-slate-100'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${likedTracks[track.id] ? 'fill-current' : ''}`} />
                  </button>

                  <button
                    onClick={() => {
                      setPlayerMode('custom');
                      handlePlayToggle(track);
                    }}
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs transition-all ${
                      isSelected && playerMode === 'custom' ? 'bg-violet-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-violet-100 hover:text-violet-700'
                    }`}
                    title="Play Audio Player"
                  >
                    {isTrackPlaying && playerMode === 'custom' ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};


