import React, { useEffect, useRef, useState } from 'react';
import {
  FALLING_ITEM_META,
  FallingItemType,
  GARDEN_BACKDROP_SRC,
  ReadPromptData,
  STEP1_QUOTAS,
} from '../types/game';
import { audioEngine } from '../utils/audio';
import { BasketSprite, ItemSprite } from './GardenIllustrations';
import { ReadAloudPrompt } from './ReadAloudPrompt';

interface FallingEntity {
  id: number;
  type: FallingItemType;
  xPercent: number; // 8..92
  yPercent: number; // -8..105
  speed: number; // % per second
  swayOffset: number;
}

interface Step1CatchGameProps {
  sfxEnabled: boolean;
  onScoreAdd: (points: number, wordsReadDelta: number, micBonus: boolean) => void;
  onStepComplete: () => void;
}

const ITEM_TYPES: FallingItemType[] = ['sunflower_seed', 'soil', 'sunshine', 'water'];

export const Step1CatchGame: React.FC<Step1CatchGameProps> = ({
  sfxEnabled,
  onScoreAdd,
  onStepComplete,
}) => {
  const [counts, setCounts] = useState<Record<FallingItemType, number>>({
    sunflower_seed: 0,
    soil: 0,
    sunshine: 0,
    water: 0,
  });

  const [entities, setEntities] = useState<FallingEntity[]>([]);
  const [basketX, setBasketX] = useState<number>(50); // 10..90 %
  const [activePrompt, setActivePrompt] = useState<{
    prompt: ReadPromptData;
    caughtType: FallingItemType;
  } | null>(null);
  const [feedbackToast, setFeedbackToast] = useState<string | null>(null);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const countsRef = useRef(counts);
  countsRef.current = counts;

  const basketXRef = useRef(basketX);
  basketXRef.current = basketX;

  const activePromptRef = useRef(activePrompt);
  activePromptRef.current = activePrompt;

  const nextIdRef = useRef(1);
  const keysPressedRef = useRef<{ left: boolean; right: boolean }>({
    left: false,
    right: false,
  });

  const totalCollected =
    counts.sunflower_seed + counts.soil + counts.sunshine + counts.water;
  const totalRequired =
    STEP1_QUOTAS.sunflower_seed +
    STEP1_QUOTAS.soil +
    STEP1_QUOTAS.sunshine +
    STEP1_QUOTAS.water; // 11 items total

  // Keyboard movement
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        keysPressedRef.current.left = true;
      }
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        keysPressedRef.current.right = true;
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        keysPressedRef.current.left = false;
      }
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        keysPressedRef.current.right = false;
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  const triggerCatchItem = (itemType: FallingItemType) => {
    if (activePromptRef.current) return;

    const currentCounts = countsRef.current;
    if (currentCounts[itemType] >= STEP1_QUOTAS[itemType]) {
      audioEngine.playSoftBounceSfx();
      const meta = FALLING_ITEM_META[itemType];
      setFeedbackToast(`${meta.label} is full (${STEP1_QUOTAS[itemType]}/${STEP1_QUOTAS[itemType]})! Catch what you still need.`);
      window.setTimeout(() => setFeedbackToast(null), 1600);
      return;
    }

    audioEngine.playCatchSfx(itemType);
    const meta = FALLING_ITEM_META[itemType];
    const nextCount = currentCounts[itemType] + 1;

    setActivePrompt({
      caughtType: itemType,
      prompt: {
        id: `step1-${itemType}-${nextCount}-${Date.now()}`,
        title: meta.label,
        speakText: meta.speechText,
        highlightWords: [meta.label],
        ipa: meta.ipa,
        zhHint: `${meta.zh} (${nextCount}/${STEP1_QUOTAS[itemType]})`,
        visualType: itemType,
        stepLabel: 'Step 1 · Garden Catch',
        expectedMatches:
          itemType === 'sunflower_seed'
            ? ['sunflower seed', 'seed', 'sunflower']
            : [meta.label],
      },
    });
  };

  // Pick next item weighted toward still-needed items
  const pickSpawnType = (): FallingItemType => {
    const c = countsRef.current;
    const needed: FallingItemType[] = [];
    ITEM_TYPES.forEach((t) => {
      const remaining = STEP1_QUOTAS[t] - c[t];
      for (let i = 0; i < Math.max(remaining, 0); i++) {
        needed.push(t);
      }
    });
    if (needed.length === 0) return 'sunflower_seed';
    // 85% chance spawn a needed item, 15% random item for variety
    if (Math.random() < 0.85) {
      return needed[Math.floor(Math.random() * needed.length)];
    }
    return ITEM_TYPES[Math.floor(Math.random() * ITEM_TYPES.length)];
  };

  // Game loop
  useEffect(() => {
    let animFrame = 0;
    let lastTime = performance.now();
    let spawnAccumulator = 0.65;

    const loop = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!activePromptRef.current) {
        // Keyboard basket steering
        let bx = basketXRef.current;
        if (keysPressedRef.current.left) bx -= 58 * dt;
        if (keysPressedRef.current.right) bx += 58 * dt;
        bx = Math.max(10, Math.min(90, bx));
        if (bx !== basketXRef.current) {
          basketXRef.current = bx;
          setBasketX(bx);
        }

        // Spawn falling items
        spawnAccumulator += dt;
        if (spawnAccumulator >= 0.92) {
          spawnAccumulator = 0;
          setEntities((prev) => {
            if (prev.length >= 7) return prev;
            const newEntity: FallingEntity = {
              id: nextIdRef.current++,
              type: pickSpawnType(),
              xPercent: 10 + Math.random() * 80,
              yPercent: -6,
              speed: 19 + Math.random() * 11,
              swayOffset: Math.random() * Math.PI * 2,
            };
            return [...prev, newEntity];
          });
        }

        // Move & check basket collision
        let caughtInFrame: FallingItemType | null = null;
        let caughtId: number | null = null;

        setEntities((prev) => {
          const updated: FallingEntity[] = [];
          for (const ent of prev) {
            const nextY = ent.yPercent + ent.speed * dt;
            // Check basket catch zone (y: 78..90, x within ±9.5% of basket)
            const inVerticalZone = nextY >= 77 && nextY <= 90;
            const inHorizontalZone = Math.abs(ent.xPercent - basketXRef.current) <= 9.5;

            if (inVerticalZone && inHorizontalZone && !caughtInFrame) {
              caughtInFrame = ent.type;
              caughtId = ent.id;
              continue; // remove caught item
            }
            if (nextY <= 104) {
              updated.push({ ...ent, yPercent: nextY });
            }
          }
          return updated;
        });

        if (caughtInFrame !== null && caughtId !== null) {
          triggerCatchItem(caughtInFrame);
        }
      }

      animFrame = requestAnimationFrame(loop);
    };

    animFrame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animFrame);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (activePromptRef.current || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(10, Math.min(90, relX));
    basketXRef.current = clamped;
    setBasketX(clamped);
  };

  const handleDirectTapItem = (ent: FallingEntity, e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePromptRef.current) return;
    setEntities((prev) => prev.filter((item) => item.id !== ent.id));
    triggerCatchItem(ent.type);
  };

  const handlePromptComplete = (usedMic: boolean) => {
    if (!activePrompt) return;
    const caughtType = activePrompt.caughtType;
    const points = usedMic ? 30 : 20;
    onScoreAdd(points, 1, usedMic);

    const updated = {
      ...counts,
      [caughtType]: Math.min(counts[caughtType] + 1, STEP1_QUOTAS[caughtType]),
    };
    setCounts(updated);
    setActivePrompt(null);

    const doneAll = ITEM_TYPES.every((t) => updated[t] >= STEP1_QUOTAS[t]);
    if (doneAll) {
      window.setTimeout(() => {
        onStepComplete();
      }, 320);
    }
  };

  return (
    <div className="flex flex-col gap-4 w-full">
      {/* Step 1 Instruction + Live Quota Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 rounded-2xl bg-white border border-emerald-100 px-5 py-3.5 shadow-xs">
        <div>
          <p className="text-xs font-semibold text-emerald-700">
            Step 1 of 4 · Catch & Read in the Garden
          </p>
          <p className="text-sm text-slate-600 mt-0.5">
            Move your basket (or tap items directly) to catch what you need, then read each word aloud!
          </p>
        </div>

        {/* Clean Zero-Pill Quota Counters */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 shrink-0">
          {ITEM_TYPES.map((type) => {
            const meta = FALLING_ITEM_META[type];
            const current = counts[type];
            const goal = STEP1_QUOTAS[type];
            const isComplete = current >= goal;
            return (
              <div
                key={type}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-xl border transition-colors ${
                  isComplete
                    ? 'bg-emerald-50/80 border-emerald-200 text-emerald-900'
                    : 'bg-slate-50/70 border-slate-200/80 text-slate-800'
                }`}
              >
                <ItemSprite type={type} size={28} />
                <div className="min-w-0">
                  <div className="text-xs font-semibold truncate">{meta.label}</div>
                  <div className="font-mono text-xs tabular-nums text-slate-600">
                    {current}/{goal} {isComplete ? '✓' : ''}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive Sky & Meadow Stage */}
      <div
        ref={stageRef}
        onPointerMove={handlePointerMove}
        className="relative w-full h-[460px] sm:h-[520px] rounded-3xl overflow-hidden border border-emerald-200/80 shadow-sm select-none touch-none"
      >
        {/* Illustrated Garden Backdrop */}
        <img
          src={GARDEN_BACKDROP_SRC}
          alt="Sunny garden meadow sky"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />
        {/* Gentle bright sky scrim for crystal-clear sprite contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-sky-50/20 via-transparent to-emerald-950/15 pointer-events-none" />

        {/* Progress readout top-left */}
        <div className="absolute top-3.5 left-4 z-10 bg-white/90 backdrop-blur-xs px-3.5 py-1.5 rounded-xl border border-emerald-100 text-xs font-semibold text-emerald-950 tabular-nums shadow-xs">
          Collected: {totalCollected} / {totalRequired}
        </div>

        {/* Helpful Toast when quota already full */}
        {feedbackToast && (
          <div className="absolute top-3.5 right-4 z-20 bg-amber-50/95 border border-amber-200 text-amber-900 px-3.5 py-1.5 rounded-xl text-xs font-semibold shadow-sm">
            {feedbackToast}
          </div>
        )}

        {/* Falling Items */}
        {entities.map((ent) => {
          const meta = FALLING_ITEM_META[ent.type];
          const isFull = counts[ent.type] >= STEP1_QUOTAS[ent.type];
          return (
            <button
              key={ent.id}
              type="button"
              onClick={(e) => handleDirectTapItem(ent, e)}
              aria-label={`Catch ${meta.label}`}
              style={{
                left: `${ent.xPercent}%`,
                top: `${ent.yPercent}%`,
                transform: 'translate(-50%, -50%)',
              }}
              className={`absolute z-10 flex flex-col items-center group cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-500 rounded-2xl p-1 transition-opacity ${
                isFull ? 'opacity-55' : 'opacity-100'
              }`}
            >
              <div className="drop-shadow-md group-hover:scale-110 transition-transform duration-100">
                <ItemSprite type={ent.type} size={56} />
              </div>
              <span className="mt-0.5 px-2 py-0.5 rounded-md bg-white/90 text-[11px] font-semibold text-slate-800 shadow-xs whitespace-nowrap">
                {meta.label}
              </span>
            </button>
          );
        })}

        {/* Garden Basket */}
        <div
          style={{
            left: `${basketX}%`,
            transform: 'translateX(-50%)',
          }}
          className="absolute bottom-4 z-10 pointer-events-none flex flex-col items-center"
        >
          <BasketSprite width={116} height={70} />
        </div>
      </div>

      {activePrompt && (
        <ReadAloudPrompt
          prompt={activePrompt.prompt}
          sfxEnabled={sfxEnabled}
          onComplete={handlePromptComplete}
        />
      )}
    </div>
  );
};
