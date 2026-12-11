import React, { useState } from 'react';
import { ArrowRight, Hand } from 'lucide-react';
import {
  FALLING_ITEM_META,
  FallingItemType,
  GARDEN_BACKDROP_SRC,
  ReadPromptData,
} from '../types/game';
import { audioEngine } from '../utils/audio';
import { GardenPlanterScene, ItemSprite, PlantVisualStage } from './GardenIllustrations';
import { ReadAloudPrompt } from './ReadAloudPrompt';

interface Step2PlantStageProps {
  sfxEnabled: boolean;
  onScoreAdd: (points: number, wordsReadDelta: number, micBonus: boolean) => void;
  onStepComplete: () => void;
}

type PlantTask = 'soil' | 'sunflower_seed' | 'water' | 'sunshine' | 'done';

const TASK_ORDER: FallingItemType[] = ['soil', 'sunflower_seed', 'water', 'sunshine'];

export const Step2PlantStage: React.FC<Step2PlantStageProps> = ({
  sfxEnabled,
  onScoreAdd,
  onStepComplete,
}) => {
  const [completedTasks, setCompletedTasks] = useState<FallingItemType[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const [activePrompt, setActivePrompt] = useState<{
    prompt: ReadPromptData;
    task: FallingItemType;
  } | null>(null);
  const [hintMessage, setHintMessage] = useState<string | null>(null);

  const currentTask: PlantTask =
    TASK_ORDER.find((t) => !completedTasks.includes(t)) ?? 'done';

  const getVisualStage = (): PlantVisualStage => {
    if (completedTasks.includes('sunshine')) return 'sunlit';
    if (completedTasks.includes('water')) return 'watered';
    if (completedTasks.includes('sunflower_seed')) return 'seed_planted';
    if (completedTasks.includes('soil')) return 'soil_added';
    return 'empty_pot';
  };

  const triggerTask = (itemType: FallingItemType) => {
    if (activePrompt || currentTask === 'done') return;

    if (itemType !== currentTask) {
      audioEngine.playSoftBounceSfx();
      const neededMeta = FALLING_ITEM_META[currentTask];
      setHintMessage(`Let's add ${neededMeta.label} next!`);
      window.setTimeout(() => setHintMessage(null), 1800);
      return;
    }

    if (itemType === 'water') {
      audioEngine.playWaterPourSfx();
    } else if (itemType === 'sunshine') {
      audioEngine.playSunshineWarmSfx();
    } else {
      audioEngine.playCatchSfx(itemType);
    }

    const promptMap: Record<FallingItemType, ReadPromptData> = {
      soil: {
        id: 'step2-soil',
        title: 'Put soil in the pot!',
        speakText: 'Put soil in the pot!',
        highlightWords: ['soil'],
        ipa: '/sɔɪl/',
        zhHint: '把土壤放进花盆里！',
        visualType: 'soil',
        stepLabel: 'Step 2 · Planting',
        expectedMatches: ['soil', 'put soil'],
      },
      sunflower_seed: {
        id: 'step2-seed',
        title: 'Put the sunflower seed in the soil!',
        speakText: 'Put the sunflower seed in the soil!',
        highlightWords: ['sunflower seed', 'soil'],
        ipa: '/ˈsʌnflaʊər siːd/',
        zhHint: '把向日葵种子放进土壤里！',
        visualType: 'plant_seed',
        stepLabel: 'Step 2 · Planting',
        expectedMatches: ['sunflower seed', 'seed', 'soil'],
      },
      water: {
        id: 'step2-water',
        title: 'Add water!',
        speakText: 'Add water!',
        highlightWords: ['water'],
        ipa: '/ˈwɔːtər/',
        zhHint: '给种子浇水！',
        visualType: 'water',
        stepLabel: 'Step 2 · Nurturing',
        expectedMatches: ['water', 'add water'],
      },
      sunshine: {
        id: 'step2-sunshine',
        title: 'Add sunshine!',
        speakText: 'Add sunshine!',
        highlightWords: ['sunshine'],
        ipa: '/ˈsʌnʃaɪn/',
        zhHint: '给种子晒太阳！',
        visualType: 'sunshine',
        stepLabel: 'Step 2 · Nurturing',
        expectedMatches: ['sunshine', 'add sunshine', 'sun'],
      },
    };

    setActivePrompt({
      task: itemType,
      prompt: promptMap[itemType],
    });
  };

  const handlePromptComplete = (usedMic: boolean) => {
    if (!activePrompt) return;
    const finishedTask = activePrompt.task;
    onScoreAdd(usedMic ? 30 : 20, 1, usedMic);

    const nextCompleted = [...completedTasks, finishedTask];
    setCompletedTasks(nextCompleted);
    setActivePrompt(null);

    if (nextCompleted.length === TASK_ORDER.length) {
      window.setTimeout(() => {
        onStepComplete();
      }, 600);
    }
  };

  const handleDragStart = (e: React.DragEvent, type: FallingItemType) => {
    e.dataTransfer.setData('text/plain', type);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const dropped = e.dataTransfer.getData('text/plain') as FallingItemType;
    if (TASK_ORDER.includes(dropped)) {
      triggerTask(dropped);
    }
  };

  const taskInstruction = () => {
    switch (currentTask) {
      case 'soil':
        return '1. Drag or click Soil to fill the flowerpot.';
      case 'sunflower_seed':
        return '2. Put the Sunflower Seed in the soil.';
      case 'water':
        return '3. Pour Water onto the soil.';
      case 'sunshine':
        return '4. Add warm Sunshine so the seed wakes up!';
      case 'done':
        return 'Great job! Your seed is ready to sprout!';
    }
  };

  return (
    <div className="flex flex-col gap-4 w-full">
      {/* Header instruction bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-white border border-emerald-100 px-5 py-3.5 shadow-xs">
        <div>
          <p className="text-xs font-semibold text-emerald-700">
            Step 2 of 4 · Plant & Nurture
          </p>
          <p className="text-base font-semibold text-emerald-950 mt-0.5">
            {taskInstruction()}
          </p>
        </div>
        <div className="text-xs font-mono text-slate-600 tabular-nums shrink-0">
          Progress: {completedTasks.length} / {TASK_ORDER.length}
        </div>
      </div>

      {/* Two-zone Interactive Garden Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left: Interactive Planter Canvas (7 cols) */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragOver(true);
          }}
          onDragLeave={() => setIsDragOver(false)}
          onDrop={handleDrop}
          className={`lg:col-span-7 relative min-h-[420px] sm:min-h-[470px] rounded-3xl overflow-hidden border-2 transition-colors flex flex-col justify-end items-center p-6 ${
            isDragOver
              ? 'border-amber-400 ring-4 ring-amber-200/60'
              : 'border-emerald-200/80'
          }`}
        >
          <img
            src={GARDEN_BACKDROP_SRC}
            alt="Sunny garden backdrop"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/20 via-transparent to-sky-50/20 pointer-events-none" />

          {hintMessage && (
            <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 bg-amber-50 border border-amber-200 text-amber-900 px-4 py-1.5 rounded-xl text-xs font-semibold shadow-sm whitespace-nowrap">
              {hintMessage}
            </div>
          )}

          <div className="relative z-10 w-full flex justify-center">
            <GardenPlanterScene
              stage={getVisualStage()}
              onPlantTap={
                currentTask !== 'done'
                  ? () => triggerTask(currentTask)
                  : undefined
              }
              interactiveHint={taskInstruction()}
            />
          </div>
        </div>

        {/* Right: Collected Garden Tray (5 cols) */}
        <div className="lg:col-span-5 rounded-3xl bg-white border border-emerald-100 p-6 flex flex-col justify-between shadow-xs">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-xl font-bold text-emerald-950">
                Your Garden Basket
              </h3>
              <span className="text-xs text-slate-500 flex items-center gap-1">
                <Hand className="w-3.5 h-3.5" />
                Click or drag
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              {TASK_ORDER.map((type, idx) => {
                const meta = FALLING_ITEM_META[type];
                const isDone = completedTasks.includes(type);
                const isNext = currentTask === type;
                const qtyLabel =
                  type === 'soil'
                    ? '×3'
                    : type === 'sunflower_seed'
                    ? '×5'
                    : type === 'water'
                    ? '×2'
                    : '×1';

                return (
                  <button
                    key={type}
                    type="button"
                    draggable={!isDone}
                    onDragStart={(e) => handleDragStart(e, type)}
                    onClick={() => triggerTask(type)}
                    disabled={isDone}
                    className={`w-full flex items-center justify-between gap-3 p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                      isDone
                        ? 'bg-emerald-50/70 border-emerald-200 opacity-65 cursor-default'
                        : isNext
                        ? 'bg-amber-50/80 border-amber-300 shadow-sm hover:bg-amber-100/70 active:scale-[0.99]'
                        : 'bg-slate-50/70 border-slate-200 hover:bg-slate-100/70'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="h-12 w-12 rounded-xl bg-white border border-slate-100 flex items-center justify-center shrink-0">
                        <ItemSprite type={type} size={38} />
                      </div>
                      <div className="min-w-0">
                        <div className="font-display text-base font-bold text-slate-900 truncate">
                          {idx + 1}. {meta.label}{' '}
                          <span className="font-mono text-xs font-medium text-slate-500">
                            {qtyLabel}
                          </span>
                        </div>
                        <div className="text-xs text-slate-600">{meta.zh}</div>
                      </div>
                    </div>

                    <div className="shrink-0 text-xs font-semibold">
                      {isDone ? (
                        <span className="text-emerald-700">Added ✓</span>
                      ) : isNext ? (
                        <span className="inline-flex items-center gap-1 text-amber-800">
                          Use <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      ) : (
                        <span className="text-slate-400">Wait</span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-100 text-xs text-slate-500 leading-relaxed">
            Tip: Put the <strong className="text-slate-700">sunflower seed</strong> in the{' '}
            <strong className="text-slate-700">soil</strong>, then add{' '}
            <strong className="text-slate-700">water</strong> and{' '}
            <strong className="text-slate-700">sunshine</strong>!
          </div>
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
