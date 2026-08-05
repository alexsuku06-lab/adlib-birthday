import React, { useState } from 'react';
import { Flame, Sparkles, RefreshCw, Gift, Heart, Smile } from 'lucide-react';
import { cakeImg } from '../data/defaultData';
import { birthdayAudio, triggerPartyConfetti } from '../utils/audio';

interface CakeCandleSectionProps {
  friendName: string;
}

export const CakeCandleSection: React.FC<CakeCandleSectionProps> = ({ friendName }) => {
  const [candlesLit, setCandlesLit] = useState(true);
  const [showWishModal, setShowWishModal] = useState(false);
  const [userWishText, setUserWishText] = useState('');
  const [savedWish, setSavedWish] = useState<string | null>(null);

  const handleBlowCandles = () => {
    if (!candlesLit) return;
    setCandlesLit(false);
    triggerPartyConfetti();
    birthdayAudio.playSuccessChime();
    setShowWishModal(true);
  };

  const handleRelight = () => {
    setCandlesLit(true);
  };

  const handleSaveWish = (e: React.FormEvent) => {
    e.preventDefault();
    if (userWishText) {
      setSavedWish(userWishText);
      setShowWishModal(false);
      triggerPartyConfetti();
    }
  };

  return (
    <section className="bg-gradient-to-br from-amber-500/10 via-rose-500/10 to-indigo-500/10 rounded-3xl p-6 sm:p-8 border border-amber-200/50 relative overflow-hidden space-y-6">
      <div className="flex flex-col md:flex-row items-center gap-8">
        {/* Interactive Cake Visual Box */}
        <div className="relative w-full md:w-1/2 max-w-md aspect-square bg-white rounded-2xl overflow-hidden shadow-lg border border-amber-100 flex items-center justify-center p-4 group">
          <img
            src={cakeImg}
            alt="Birthday Cake"
            className="w-full h-full object-cover rounded-xl"
            referrerPolicy="no-referrer"
          />

          {/* Candle Flames Overlay */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center gap-6 z-10 pointer-events-none">
            {[1, 2, 3].map((num) => (
              <div key={num} className="relative flex flex-col items-center">
                {candlesLit ? (
                  <div className="relative">
                    <Flame className="w-8 h-8 text-amber-400 fill-amber-300 animate-bounce drop-shadow-[0_0_12px_rgba(251,191,36,0.9)]" />
                    <div className="absolute inset-0 bg-amber-400/30 blur-md rounded-full animate-pulse" />
                  </div>
                ) : (
                  <div className="text-slate-400 text-xs font-bold animate-fade-out flex flex-col items-center">
                    <span className="w-1.5 h-6 bg-slate-300/80 rounded-full animate-ping" />
                    <span className="text-[10px] text-slate-500">💨 Smoke</span>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Top Tag */}
          <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-md text-white text-xs px-3 py-1 rounded-full font-medium">
            {candlesLit ? '🔥 Candles Lit' : '✨ Blowout Complete!'}
          </div>
        </div>

        {/* Text & Control Side */}
        <div className="w-full md:w-1/2 space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-800 font-semibold text-xs">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>Interactive Birthday Tradition</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Make a Birthday Wish & Blow the Candles!
          </h2>

          <p className="text-slate-600 text-sm leading-relaxed">
            Close your eyes, make a secret wish for {friendName}, and click the blowout button below to send your blessing into the universe!
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {candlesLit ? (
              <button
                id="blow-candle-action-btn"
                onClick={handleBlowCandles}
                className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 via-rose-500 to-pink-500 hover:from-amber-600 hover:to-pink-600 text-white font-bold text-sm shadow-md transition-all active:scale-95"
              >
                <Flame className="w-5 h-5 text-amber-200 animate-pulse" />
                <span>Blow Out Candles! 🎂</span>
              </button>
            ) : (
              <button
                id="relight-candles-btn"
                onClick={handleRelight}
                className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-white hover:bg-slate-50 text-slate-800 font-semibold text-sm border border-slate-200 shadow-2xs transition-all"
              >
                <RefreshCw className="w-4 h-4 text-amber-600" />
                <span>Relight Candles</span>
              </button>
            )}
          </div>

          {savedWish && (
            <div className="bg-white/80 backdrop-blur-md p-4 rounded-2xl border border-amber-200 text-xs text-slate-700 space-y-1">
              <span className="font-bold text-amber-800 flex items-center gap-1">
                <Heart className="w-3.5 h-3.5 text-rose-500 fill-current" />
                Saved Birthday Wish for {friendName}:
              </span>
              <p className="italic text-slate-600">"{savedWish}"</p>
            </div>
          )}
        </div>
      </div>

      {/* Secret Wish Popup Modal */}
      {showWishModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs p-4 flex items-center justify-center animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 text-center space-y-5 shadow-2xl border border-amber-200">
            <div className="w-14 h-14 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center mx-auto">
              <Gift className="w-7 h-7" />
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-bold text-slate-900">Your Wish Has Been Made! ✨</h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                Type your special wish or blessing for {friendName} to save it on this birthday page!
              </p>
            </div>

            <form onSubmit={handleSaveWish} className="space-y-3">
              <textarea
                rows={3}
                required
                placeholder={`May ${friendName} have an incredible year filled with happiness and success...`}
                value={userWishText}
                onChange={(e) => setUserWishText(e.target.value)}
                className="w-full p-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-amber-500 focus:outline-hidden"
              />

              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowWishModal(false)}
                  className="px-4 py-2 text-xs text-slate-500 font-semibold"
                >
                  Skip
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs shadow-xs"
                >
                  Seal Wish ❤️
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
