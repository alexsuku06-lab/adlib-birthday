import React from 'react';
import { Mail, Heart, X, Sparkles } from 'lucide-react';
import { triggerPartyConfetti } from '../utils/audio';

interface LetterModalProps {
  friendName: string;
  letterText: string;
  onClose: () => void;
}

export const LetterModal: React.FC<LetterModalProps> = ({ friendName, letterText, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md p-4 flex items-center justify-center animate-in fade-in zoom-in-95 duration-200">
      <div className="bg-amber-50/95 border-2 border-amber-200 rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden">
        {/* Decorative corner icon */}
        <div className="flex items-center justify-between border-b border-amber-200/60 pb-4">
          <div className="flex items-center gap-2 text-amber-800">
            <Mail className="w-5 h-5" />
            <h3 className="font-extrabold text-lg tracking-tight">Special Birthday Letter</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-amber-800 hover:bg-amber-100/80 rounded-xl transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Letter Body */}
        <div className="space-y-4 font-serif text-slate-800 leading-relaxed text-sm sm:text-base">
          <p className="font-bold text-amber-900 text-lg font-sans">Dearest {friendName},</p>
          <p className="whitespace-pre-line text-slate-700 italic bg-white/60 p-5 rounded-2xl border border-amber-100 shadow-2xs">
            {letterText}
          </p>
        </div>

        {/* Footer Sign-off */}
        <div className="flex items-center justify-between pt-4 border-t border-amber-200/60">
          <div className="flex items-center gap-1.5 text-xs text-rose-600 font-bold font-sans">
            <Heart className="w-4 h-4 fill-current animate-pulse" />
            <span>Forever Friends</span>
          </div>

          <button
            onClick={() => {
              triggerPartyConfetti();
              onClose();
            }}
            className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-600 hover:to-rose-600 text-white font-bold text-xs shadow-sm font-sans"
          >
            <Sparkles className="w-4 h-4" />
            <span>Send Hugs & Close</span>
          </button>
        </div>
      </div>
    </div>
  );
};
