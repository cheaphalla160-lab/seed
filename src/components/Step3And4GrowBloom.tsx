import React, { useState } from 'react';
import { Sparkles, Sprout, Sun } from 'lucide-react';
import { GARDEN_BACKDROP_SRC, ReadPromptData } from '../types/game';
import { audioEngine } from '../utils/audio';
import { GardenPlanterScene, PlantVisualStage } from './GardenIllustrations';
import { ReadAloudPrompt } from './ReadAloudPrompt';

interface Step3And4GrowBloomProps {
  stageMode: 'STEP3_SPROUT' | 'STEP4_BLOOM';
  sfxEnabled: boolean;
  onScoreAdd: (points: number, wordsReadDelta: number, micBonus: boolean) => void;
  onEnterStep4: () => void;
  onFinishGame: () => void;
}

export const Step3And4GrowBloom: React.FC<Step3And4GrowBloomProps> = ({
  stageMode,
  sfxEnabled,
  onScoreAdd,
  onEnterStep4,
  onFinishGame,
}) => {
  // Step 3 sub-states: tapping sprout 1..5 -> then 'grow_into' prompt
  const [sproutTaps, setSproutTaps] = useState<number>(0); // 0..5
  const [hasGrownInto, setHasGrownInto] = useState<boolean>(false);
  const [hasBloomed, setHasBloomed] = useState<boolean>(false);
  const [activePrompt, setActivePrompt] = useState<{
    prompt: ReadPromptData;
    kind: 'sprout_tap' | 'grow_into' | 'bloom';
  } | null>(null);

  const getVisualStage = (): PlantVisualStage => {
    if (stageMode === 'STEP4_BLOOM') {
      return hasBloomed ? 'bloom' : 'grow_into';
    }
    if (hasGrownInto) return 'grow_into';
    if (sproutTaps === 0) return 'sprout_1';
    if (sproutTaps === 1) return 'sprout_1';
    if (sproutTaps === 2) return 'sprout_2';
    if (sproutTaps === 3) return 'sprout_3';
    if (sproutTaps === 4) return 'sprout_4';
    return 'sprout_5';
  };

  const handleTapSprout = () => {
    if (activePrompt || stageMode !== 'STEP3_SPROUT') return;

    if (sproutTaps < 5) {
      const nextTap = sproutTaps + 1;
      setSproutTaps(nextTap);
      audioEngine.playSproutTapSfx(nextTap);

      setActivePrompt({
        kind: 'sprout_tap',
        prompt: {
          id: `sprout-tap-${nextTap}-${Date.now()}`,
          title: 'Sunflower sprout, come out!',
          speakText: 'Sunflower sprout, come out!',
          highlightWords: ['sprout', 'come out'],
          ipa: '/spraʊt/ · /kʌm aʊt/',
          zhHint: `向日葵嫩芽，快长出来吧！ (${nextTap}/5)`,
          visualType: 'sprout',
          stepLabel: `Step 3 · Sprout Tap ${nextTap} of 5`,
          expectedMatches: ['sprout', 'come out', 'sunflower sprout'],
        },
      });
    }
  };

  const handleTapBloom = () => {
    if (activePrompt || stageMode !== 'STEP4_BLOOM' || hasBloomed) return;
    setHasBloomed(true);
    audioEngine.playBloomFanfareSfx();

    setActivePrompt({
      kind: 'bloom',
      prompt: {
        id: `bloom-${Date.now()}`,
        title: 'Sunflower bloom!',
        speakText: 'Sunflower bloom!',
        highlightWords: ['sunflower', 'bloom'],
        ipa: '/ˈsʌnflaʊər bluːm/',
        zhHint: '向日葵绽放啦！',
        visualType: 'bloom',
        stepLabel: 'Step 4 · Final Bloom',
        expectedMatches: ['bloom', 'sunflower bloom', 'sunflower'],
      },
    });
  };

  const handlePromptComplete = (usedMic: boolean) => {
    if (!activePrompt) return;
    const kind = activePrompt.kind;
    onScoreAdd(usedMic ? 30 : 20, 1, usedMic);
    setActivePrompt(null);

    if (kind === 'sprout_tap' && sproutTaps >= 5) {
      // Transition into "It grows into a sunflower!"
      window.setTimeout(() => {
        setHasGrownInto(true);
        audioEngine.playGrowIntoSfx();
        setActivePrompt({
          kind: 'grow_into',
          prompt: {
            id: `grow-into-${Date.now()}`,
            title: 'It grows into a sunflower!',
            speakText: 'It grows into a sunflower!',
            highlightWords: ['grows into', 'sunflower'],
            ipa: '/ɡrəʊ ˈɪntuː/ · /ˈsʌnflaʊər/',
            zhHint: '它长成了一株向日葵！',
            visualType: 'grow_into',
            stepLabel: 'Step 3 · Growing Tall',
            expectedMatches: ['grow into', 'grows into', 'sunflower'],
          },
        });
      }, 380);
    } else if (kind === 'grow_into') {
      window.setTimeout(() => {
        onEnterStep4();
      }, 300);
    } else if (kind === 'bloom') {
      window.setTimeout(() => {
        onFinishGame();
      }, 650);
    }
  };

  return (
    <div className="flex flex-col gap-4 w-full">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-white border border-emerald-100 px-5 py-3.5 shadow-xs">
        <div>
          <p className="text-xs font-semibold text-emerald-700">
            {stageMode === 'STEP3_SPROUT'
              ? 'Step 3 of 4 · Tap Sprout & Grow Into Sunflower'
              : 'Step 4 of 4 · Sunflower Bloom'}
          </p>
          <p className="text-base font-semibold text-emerald-950 mt-0.5">
            {stageMode === 'STEP3_SPROUT'
              ? 'Tap the little sprout 5 times and read "Sunflower sprout, come out!"'
              : 'Tap the glowing bud or click "Bloom!" and read "Sunflower bloom!"'}
          </p>
        </div>

        <div className="font-mono text-xs text-slate-600 tabular-nums shrink-0">
          {stageMode === 'STEP3_SPROUT'
            ? `Sprout Taps: ${sproutTaps} / 5`
            : hasBloomed
            ? 'Bloomed! ✓'
            : 'Ready to Bloom'}
        </div>
      </div>

      {/* Main Garden Interactive Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-8 relative min-h-[430px] sm:min-h-[490px] rounded-3xl overflow-hidden border border-emerald-200/80 flex flex-col justify-end items-center p-6">
          <img
            src={GARDEN_BACKDROP_SRC}
            alt="Sunny garden backdrop"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/20 via-transparent to-sky-50/20 pointer-events-none" />

          {/* Floating instruction hint inside canvas */}
          <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-xs px-3.5 py-1.5 rounded-xl border border-emerald-100 text-xs font-semibold text-emerald-950 shadow-xs">
            {stageMode === 'STEP3_SPROUT'
              ? 'Tap the green sprout directly!'
              : 'Tap the flower bud to bloom!'}
          </div>

          <div className="relative z-10 w-full flex justify-center">
            <GardenPlanterScene
              stage={getVisualStage()}
              onPlantTap={
                stageMode === 'STEP3_SPROUT' ? handleTapSprout : handleTapBloom
              }
              interactiveHint={
                stageMode === 'STEP3_SPROUT'
                  ? 'Tap sprout to help it come out'
                  : 'Tap bud to make sunflower bloom'
              }
            />
          </div>
        </div>

        {/* Right Action Control Card */}
        <div className="lg:col-span-4 rounded-3xl bg-white border border-emerald-100 p-6 flex flex-col justify-between shadow-xs">
          {stageMode === 'STEP3_SPROUT' ? (
            <>
              <div>
                <h3 className="font-display text-2xl font-bold text-emerald-950 mb-2">
                  Help the Sprout Come Out!
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-5">
                  Each tap gives the baby sunflower energy to push through the soil and grow tall.
                </p>

                {/* 5-step visual progress bars */}
                <div className="mb-6">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-600 mb-2">
                    <span>Sprout Growth</span>
                    <span className="font-mono tabular-nums">{sproutTaps} / 5</span>
                  </div>
                  <div className="grid grid-cols-5 gap-2">
                    {[1, 2, 3, 4, 5].map((step) => (
                      <div
                        key={step}
                        className={`h-3 rounded-full transition-colors ${
                          sproutTaps >= step ? 'bg-emerald-500' : 'bg-slate-200'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl bg-emerald-50/70 border border-emerald-100 p-4 text-sm text-emerald-950">
                  <div className="text-xs font-semibold text-emerald-700 mb-1">
                    Target Sentence
                  </div>
                  <div className="font-display text-lg font-bold">
                    &ldquo;Sunflower <span className="text-amber-700">sprout</span>,{' '}
                    <span className="text-amber-700">come out</span>!&rdquo;
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleTapSprout}
                disabled={sproutTaps >= 5 || Boolean(activePrompt)}
                className="mt-6 w-full py-4 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 active:scale-[0.98] text-white font-display text-xl font-bold shadow-sm transition-all flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <Sprout className="w-6 h-6" />
                Tap Sprout ({sproutTaps}/5)
              </button>
            </>
          ) : (
            <>
              <div>
                <h3 className="font-display text-2xl font-bold text-emerald-950 mb-2">
                  Time to Bloom!
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-5">
                  The stalk has grown into a tall sunflower with a bright golden bud. Click{' '}
                  <strong className="text-amber-700">Bloom</strong> and read aloud!
                </p>

                <div className="rounded-2xl bg-amber-50/80 border border-amber-200 p-4 text-sm text-amber-950">
                  <div className="text-xs font-semibold text-amber-700 mb-1">
                    Final Sentence
                  </div>
                  <div className="font-display text-xl font-bold">
                    &ldquo;<span className="text-emerald-800">Sunflower</span>{' '}
                    <span className="text-amber-700">bloom</span>!&rdquo;
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleTapBloom}
                disabled={hasBloomed || Boolean(activePrompt)}
                className="mt-6 w-full py-4 px-6 rounded-2xl bg-amber-500 hover:bg-amber-600 disabled:opacity-50 active:scale-[0.98] text-white font-display text-xl font-bold shadow-sm transition-all flex items-center justify-center gap-2.5 cursor-pointer"
              >
                {hasBloomed ? <Sparkles className="w-6 h-6" /> : <Sun className="w-6 h-6" />}
                {hasBloomed ? 'Blooming!' : 'Bloom!'}
              </button>
            </>
          )}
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
