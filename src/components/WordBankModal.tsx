import React from 'react';
import { Volume2, X } from 'lucide-react';
import { VOCABULARY_LIST } from '../types/game';
import { speakEnglish } from '../utils/audio';

interface WordBankModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WordBankModal: React.FC<WordBankModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-emerald-950/45 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="word-bank-title"
    >
      <div className="w-full max-w-3xl max-h-[86vh] flex flex-col rounded-3xl bg-white border border-emerald-100 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
          <div>
            <h2
              id="word-bank-title"
              className="font-display text-2xl font-bold text-emerald-950"
            >
              Plantation Word Bank
            </h2>
            <p className="text-sm text-slate-600">
              Click any card to listen and practice the 7 sunflower vocabulary items.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close word bank"
            className="p-2 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
          {VOCABULARY_LIST.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => speakEnglish(`${item.word}. ${item.example}`, 0.86)}
              className="group text-left p-4 rounded-2xl border border-slate-200/80 hover:border-emerald-300 bg-slate-50/50 hover:bg-emerald-50/40 transition-all cursor-pointer"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="font-display text-xl font-bold text-emerald-950">
                    {item.word}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                    <span className="font-mono">{item.ipa}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.partOfSpeech}</span>
                  </div>
                </div>

                <span className="p-2 rounded-xl bg-white border border-slate-200 text-sky-600 group-hover:bg-sky-50 transition-colors shrink-0">
                  <Volume2 className="w-4 h-4" />
                </span>
              </div>

              <div className="mt-2.5 text-sm font-semibold text-amber-800">
                {item.zh}
              </div>

              <div className="mt-2 pt-2 border-t border-slate-200/70 text-xs text-slate-600 leading-relaxed">
                <div className="font-medium text-slate-800">{item.example}</div>
                <div className="text-slate-500">{item.exampleZh}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
