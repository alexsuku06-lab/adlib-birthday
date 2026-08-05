import React, { useState } from 'react';
import { X, Check, Settings, Upload, Sparkles } from 'lucide-react';
import { FriendProfile } from '../types';

interface CustomizeModalProps {
  friend: FriendProfile;
  onSave: (updated: FriendProfile) => void;
  onClose: () => void;
}

export const CustomizeModal: React.FC<CustomizeModalProps> = ({ friend, onSave, onClose }) => {
  const [name, setName] = useState(friend.name);
  const [nickname, setNickname] = useState(friend.nickname);
  const [birthDate, setBirthDate] = useState(friend.birthDate);
  const [age, setAge] = useState(friend.age);
  const [avatarUrl, setAvatarUrl] = useState(friend.avatarUrl || '');
  const [heroBannerUrl, setHeroBannerUrl] = useState(friend.heroBannerUrl);
  const [specialLetter, setSpecialLetter] = useState(friend.specialLetter);
  const [favQuote, setFavQuote] = useState(friend.favQuote);
  const [hobbiesInput, setHobbiesInput] = useState(friend.hobbies.join(', '));

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setAvatarUrl(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleBannerUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setHeroBannerUrl(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const hobbies = hobbiesInput
      .split(',')
      .map((h) => h.trim())
      .filter(Boolean);

    onSave({
      name,
      nickname,
      birthDate,
      age: Number(age),
      avatarUrl,
      heroBannerUrl,
      specialLetter,
      favQuote,
      hobbies: hobbies.length ? hobbies : ['Friendship', 'Celebration'],
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs p-4 flex items-center justify-center animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 space-y-6 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-indigo-600" />
            <h3 className="text-lg font-bold text-slate-900">Customize Friend's Birthday Details</h3>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 rounded-xl hover:bg-slate-100">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          {/* Name & Nickname */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Friend's Name *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Nickname</label>
              <input
                type="text"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          {/* Age & Birth Date */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Turning Age *</label>
              <input
                type="number"
                required
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Birth Date (YYYY-MM-DD)</label>
              <input
                type="date"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          {/* Profile / Birthday Person Photo */}
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Birthday Person Photo (Avatar)</label>
            <div className="flex items-center gap-3 mb-2">
              {avatarUrl && (
                <img src={avatarUrl} alt="Preview" className="w-12 h-12 rounded-full object-cover border border-slate-200" />
              )}
              <label className="flex-1 flex items-center justify-center gap-2 p-2.5 border border-dashed border-indigo-200 hover:border-indigo-400 rounded-xl bg-indigo-50/50 text-indigo-700 cursor-pointer font-medium">
                <Upload className="w-4 h-4" />
                <span>Upload Profile Photo File</span>
                <input type="file" accept="image/*" onChange={handleAvatarUpload} className="hidden" />
              </label>
            </div>
            <input
              type="url"
              placeholder="Or paste photo URL..."
              value={avatarUrl}
              onChange={(e) => setAvatarUrl(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Hero Banner Upload / Link */}
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Header Banner Image</label>
            <div className="flex items-center gap-2 mb-2">
              <label className="flex-1 flex items-center justify-center gap-2 p-2.5 border border-dashed border-indigo-200 hover:border-indigo-400 rounded-xl bg-indigo-50/50 text-indigo-700 cursor-pointer font-medium">
                <Upload className="w-4 h-4" />
                <span>Upload Custom Header Banner</span>
                <input type="file" accept="image/*" onChange={handleBannerUpload} className="hidden" />
              </label>
            </div>
            <input
              type="url"
              placeholder="https://example.com/banner.jpg"
              value={heroBannerUrl}
              onChange={(e) => setHeroBannerUrl(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Hobbies / Traits */}
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Hobbies / Tag Keywords (Comma Separated)</label>
            <input
              type="text"
              placeholder="e.g. Photography, Road Trips, Coffee Tasting"
              value={hobbiesInput}
              onChange={(e) => setHobbiesInput(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Favorite Quote */}
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Favorite Friendship Quote</label>
            <input
              type="text"
              placeholder="e.g., Life is better with true friends."
              value={favQuote}
              onChange={(e) => setFavQuote(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Birthday Letter Text */}
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Special Birthday Letter / Message</label>
            <textarea
              rows={4}
              value={specialLetter}
              onChange={(e) => setSpecialLetter(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Submit */}
          <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold shadow-sm"
            >
              <Check className="w-4 h-4" />
              <span>Apply Changes</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
