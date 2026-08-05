import React, { useState } from 'react';
import { MessageSquareHeart, Heart, Send, Sparkles, User, ThumbsUp, Trash2 } from 'lucide-react';
import { BirthdayWish } from '../types';
import { triggerSingleBurst } from '../utils/audio';

interface WishesGuestbookProps {
  wishes: BirthdayWish[];
  onAddWish: (wish: BirthdayWish) => void;
  onLikeWish: (id: string) => void;
  onDeleteWish: (id: string) => void;
  friendName: string;
}

export const WishesGuestbook: React.FC<WishesGuestbookProps> = ({
  wishes,
  onAddWish,
  onLikeWish,
  onDeleteWish,
  friendName,
}) => {
  const [author, setAuthor] = useState('');
  const [message, setMessage] = useState('');
  const [badge, setBadge] = useState('🎉 Party Time');

  const badgeOptions = [
    '🎉 Party Time',
    '🎁 Bestie',
    '💖 Family Love',
    '🌟 Superstar',
    '☕ Coffee Buddy',
    '🚀 Co-Adventurer',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author || !message) return;

    const newWish: BirthdayWish = {
      id: `wish-${Date.now()}`,
      author,
      message,
      badge,
      date: 'Just now',
      likes: 1,
    };

    onAddWish(newWish);
    triggerSingleBurst();

    setAuthor('');
    setMessage('');
  };

  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <MessageSquareHeart className="w-6 h-6 text-rose-500" />
          <span>Birthday Wishes & Guestbook</span>
        </h2>
        <p className="text-slate-500 text-sm">
          Leave a sweet birthday message, blessing, or memory for {friendName}!
        </p>
      </div>

      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-2xs space-y-4">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Your Name / Nickname *</label>
              <input
                type="text"
                required
                placeholder="e.g. Sarah"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-rose-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Relationship / Tag Badge</label>
              <select
                value={badge}
                onChange={(e) => setBadge(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-rose-500 focus:outline-hidden bg-white"
              >
                {badgeOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Birthday Message *</label>
            <textarea
              rows={3}
              required
              placeholder={`Write your birthday message for ${friendName}...`}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-rose-500 focus:outline-hidden"
            />
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={!author || !message}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-600 disabled:opacity-50 text-white font-bold text-xs shadow-xs transition-all active:scale-95"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Post Birthday Wish</span>
            </button>
          </div>
        </form>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {wishes.map((item) => (
          <div
            key={item.id}
            className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs hover:shadow-xs transition-all space-y-3 flex flex-col justify-between group"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-rose-100 text-rose-600 font-bold text-xs flex items-center justify-center">
                    {item.author.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">{item.author}</h4>
                    <p className="text-[10px] text-slate-400">{item.date}</p>
                  </div>
                </div>

                <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-semibold text-[11px]">
                  {item.badge}
                </span>
              </div>

              <p className="text-slate-700 text-xs leading-relaxed italic">"{item.message}"</p>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
              <button
                onClick={() => onLikeWish(item.id)}
                className="flex items-center gap-1.5 text-xs text-rose-500 font-semibold hover:bg-rose-50 px-2.5 py-1 rounded-lg transition-colors"
              >
                <ThumbsUp className="w-3.5 h-3.5" />
                <span>{item.likes} Love</span>
              </button>

              <button
                onClick={() => onDeleteWish(item.id)}
                className="text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity p-1"
                title="Delete message"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
