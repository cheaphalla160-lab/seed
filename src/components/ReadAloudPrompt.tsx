import React, { useEffect, useRef, useState } from 'react';
import { Volume2, Mic, CheckCircle2, RotateCcw } from 'lucide-react';
import { ReadPromptData } from '../types/game';
import {
  audioEngine,
  isSpeechRecognitionSupported,
  listenAndVerifyEnglish,
  speakEnglish,
} from '../utils/audio';
import {
  ItemSprite,
  SunshineSprite,
  WaterDropSprite,
  SunflowerSeedSprite,
} from './GardenIllustrations';

interface ReadAloudPromptProps {
  prompt: ReadPromptData;
  sfxEnabled: boolean;
  onComplete: (usedMicVerification: boolean) => void;
}

export const ReadAloudPrompt: React.FC<ReadAloudPromptProps> = ({
  prompt,
  sfxEnabled,
  onComplete,
}) => {
  const [micSupported] = useState(() => isSpeechRecognitionSupported());
  const [micStatus, setMicStatus] = useState<'idle' | 'listening' | 'matched' | 'try_again' | 'error'>('idle');
  const [heardText, setHeardText] = useState('');
  const abortMicRef = useRef<(() => void) | null>(null);
  const completedRef = useRef(false);

  useEffect(() => {
    completedRef.current = false;
    if (sfxEnabled) {
      speakEnglish(prompt.speakText, 0.86);
    }
    return () => {
      abortMicRef.current?.();
    };
  }, [prompt.id, prompt.speakText, sfxEnabled]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'Enter') {
        if (micStatus !== 'listening') {
          e.preventDefault();
          handleManualConfirm();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  const handleManualConfirm = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    abortMicRef.current?.();
    audioEngine.playCorrectReadSfx();
    onComplete(false);
  };

  const handleListenAgain = () => {
    speakEnglish(prompt.speakText, 0.84);
  };

  const handleStartMic = () => {
    abortMicRef.current?.();
    setHeardText('');
    abortMicRef.current = listenAndVerifyEnglish(prompt.expectedMatches, (status, heard) => {
      setMicStatus(status);
      if (heard) setHeardText(heard);
      if (status === 'matched' && !completedRef.current) {
        completedRef.current = true;
        audioEngine.playCorrectReadSfx();
        window.setTimeout(() => {
          onComplete(true);
        }, 650);
      }
    });
  };

  const renderVisual = () => {
    switch (prompt.visualType) {
      case 'sunflower_seed':
      case 'soil':
      case 'sunshine':
      case 'water':
        return <ItemSprite type={prompt.visualType} size={76} />;
      case 'plant_seed':
        return (
          <div className="flex items-center gap-2">
            <SunflowerSeedSprite size={62} />
          </div>
        );
      case 'sprout':
        return (
          <svg width="76" height="76" viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path d="M12 52C16 44 24 41 32 41C40 41 48 44 52 52H12Z" fill="#7C4A2D" stroke="#4A2B18" strokeWidth="2.2" />
            <path d="M32 42V22" stroke="#16A34A" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M32 28C22 18 12 21 12 31C16 37 25 36 32 28Z" fill="#4ADE80" stroke="#15803D" strokeWidth="2.2" />
            <path d="M32 24C42 14 52 17 52 27C48 33 39 32 32 24Z" fill="#22C55E" stroke="#15803D" strokeWidth="2.2" />
          </svg>
        );
      case 'grow_into':
        return (
          <div className="flex items-center gap-2">
            <SunshineSprite size={52} />
            <WaterDropSprite size={44} />
          </div>
        );
      case 'bloom':
        return (
          <svg width="76" height="76" viewBox="0 0 64 64" fill="none" aria-hidden="true">
            {Array.from({ length: 12 }).map((_, i) => (
              <ellipse
                key={i}
                cx="32"
                cy="14"
                rx="5"
                ry="11"
                fill="#FACC15"
                stroke="#D97706"
                strokeWidth="1.6"
                transform={`rotate(${i * 30} 32 32)`}
              />
            ))}
            <circle cx="32" cy="32" r="12" fill="#854D0E" stroke="#573106" strokeWidth="2.2" />
            <circle cx="28" cy="30" r="1.6" fill="#FFFBEB" />
            <circle cx="36" cy="30" r="1.6" fill="#FFFBEB" />
            <path d="M28.5 35C30.5 37.5 33.5 37.5 35.5 35" stroke="#FFFBEB" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        );
    }
  };

  // Highlight target vocabulary words in the title sentence
  const renderHighlightedTitle = () => {
    const words = prompt.title;
    if (!prompt.highlightWords.length) return words;

    const pattern = new RegExp(`(${prompt.highlightWords.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi');
    const parts = words.split(pattern);

    return parts.map((part, idx) => {
      const isMatch = prompt.highlightWords.some(
        (hw) => hw.toLowerCase() === part.toLowerCase()
      );
      if (isMatch) {
        return (
          <span key={idx} className="text-amber-600 underline decoration-amber-400 decoration-4 underline-offset-4">
            {part}
          </span>
        );
      }
      return <React.Fragment key={idx}>{part}</React.Fragment>;
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-emerald-950/45 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="read-prompt-title"
    >
      <div className="w-full max-w-md rounded-3xl bg-white border border-emerald-100 shadow-2xl p-6 sm:p-8 text-center animate-petal-pop">
        <div className="text-xs font-medium text-emerald-700 tracking-wide mb-3">
          {prompt.stepLabel} · Read Aloud to Continue
        </div>

        <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-2xl bg-amber-50/70 border border-amber-100">
          {renderVisual()}
        </div>

        <h2
          id="read-prompt-title"
          className="font-display text-3xl sm:text-4xl font-bold text-emerald-950 tracking-tight leading-snug mb-2"
        >
          {renderHighlightedTitle()}
        </h2>

        <div className="flex items-center justify-center gap-2 text-sm text-slate-600 mb-5">
          {prompt.ipa && <span className="font-mono text-xs text-slate-500">{prompt.ipa}</span>}
          {prompt.ipa && <span aria-hidden="true">·</span>}
          <span>{prompt.zhHint}</span>
        </div>

        {/* Audio playback + Optional Mic feedback */}
        <div className="flex items-center justify-center gap-3 mb-5">
          <button
            type="button"
            onClick={handleListenAgain}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <Volume2 className="w-4 h-4 text-sky-600" />
            Listen Again
          </button>

          {micSupported && (
            <button
              type="button"
              onClick={handleStartMic}
              disabled={micStatus === 'listening' || micStatus === 'matched'}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                micStatus === 'listening'
                  ? 'border-rose-300 bg-rose-50 text-rose-700'
                  : micStatus === 'matched'
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
                  : 'border-amber-200 bg-amber-50 hover:bg-amber-100 text-amber-900'
              }`}
            >
              <Mic className="w-4 h-4" />
              {micStatus === 'listening'
                ? 'Listening...'
                : micStatus === 'matched'
                ? 'Great! +30'
                : 'Mic Check (+30)'}
            </button>
          )}
        </div>

        {micStatus === 'try_again' && (
          <p className="text-xs text-amber-700 mb-3 flex items-center justify-center gap-1.5">
            <RotateCcw className="w-3.5 h-3.5" />
            {heardText
              ? `Heard "${heardText}". Try again or tap "I Read It!"`
              : 'Did not catch that — try again or tap "I Read It!"'}
          </p>
        )}

        {micStatus === 'error' && heardText && (
          <p className="text-xs text-slate-500 mb-3">{heardText}</p>
        )}

        <button
          type="button"
          onClick={handleManualConfirm}
          className="w-full py-3.5 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.99] text-white font-display text-lg font-semibold shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <CheckCircle2 className="w-5 h-5" />
          I Read It! (+20 pts)
        </button>

        <p className="mt-2.5 text-xs text-slate-400">
          Read aloud in class, then click or press Space
        </p>
      </div>
    </div>
  );
};
