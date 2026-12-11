import React, { useEffect, useRef, useState } from 'react';
import {
  Award,
  BookOpen,
  Music,
  Play,
  RotateCcw,
  Star,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { LeaderboardModal } from './components/LeaderboardModal';
import { Step1CatchGame } from './components/Step1CatchGame';
import { Step2PlantStage } from './components/Step2PlantStage';
import { Step3And4GrowBloom } from './components/Step3And4GrowBloom';
import { WordBankModal } from './components/WordBankModal';
import {
  GameStage,
  LeaderboardEntry,
  SUNFLOWER_MASCOT_SRC,
  VOCABULARY_LIST,
} from './types/game';
import { audioEngine, speakEnglish } from './utils/audio';
import {
  addLeaderboardEntry,
  clearLeaderboard,
  loadLeaderboard,
} from './utils/leaderboard';

export default function App() {
  const [stage, setStage] = useState<GameStage>('TITLE');
  const [studentName, setStudentName] = useState<string>('');
  const [score, setScore] = useState<number>(0);
  const [wordsRead, setWordsRead] = useState<number>(0);
  const [micBonusCount, setMicBonusCount] = useState<number>(0);
  const [elapsedSec, setElapsedSec] = useState<number>(0);

  const [musicOn, setMusicOn] = useState<boolean>(true);
  const [sfxOn, setSfxOn] = useState<boolean>(true);

  const [showWordBank, setShowWordBank] = useState<boolean>(false);
  const [showLeaderboard, setShowLeaderboard] = useState<boolean>(false);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(() =>
    loadLeaderboard()
  );
  const [latestEntryId, setLatestEntryId] = useState<string | null>(null);
  const [gameRunKey, setGameRunKey] = useState<number>(1);
  const [lastSpeedBonus, setLastSpeedBonus] = useState<number>(0);

  const timerRef = useRef<number | null>(null);

  const isPlaying =
    stage === 'STEP1_CATCH' ||
    stage === 'STEP2_PLANT' ||
    stage === 'STEP3_SPROUT' ||
    stage === 'STEP4_BLOOM';

  // Elapsed timer during active play
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = window.setInterval(() => {
        setElapsedSec((prev) => prev + 1);
      }, 1000);
    } else if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }

    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [isPlaying]);

  // Cleanup music on unmount
  useEffect(() => {
    return () => {
      audioEngine.stopMusic();
    };
  }, []);

  const toggleMusic = () => {
    const next = !musicOn;
    setMusicOn(next);
    audioEngine.setMusicEnabled(next);
  };

  const toggleSfx = () => {
    const next = !sfxOn;
    setSfxOn(next);
    audioEngine.setSfxEnabled(next);
  };

  const startNewGame = () => {
    setScore(0);
    setWordsRead(0);
    setMicBonusCount(0);
    setElapsedSec(0);
    setLastSpeedBonus(0);
    setLatestEntryId(null);
    setGameRunKey((k) => k + 1);
    setStage('STEP1_CATCH');

    if (musicOn) {
      audioEngine.startMusic();
    }
  };

  const handleRestartToTitle = () => {
    setStage('TITLE');
    audioEngine.stopMusic();
  };

  const handleScoreAdd = (
    points: number,
    wordsReadDelta: number,
    micBonus: boolean
  ) => {
    setScore((prev) => prev + points);
    setWordsRead((prev) => prev + wordsReadDelta);
    if (micBonus) {
      setMicBonusCount((prev) => prev + 1);
    }
  };

  const handleFinishGame = () => {
    const speedBonus = Math.max(0, 120 - elapsedSec);
    const finalTotal = score + speedBonus;
    setLastSpeedBonus(speedBonus);
    setScore(finalTotal);

    const stars: 1 | 2 | 3 =
      finalTotal >= 480 ? 3 : finalTotal >= 380 ? 2 : 1;

    const cleanName = studentName.trim() || 'Sunflower Star';
    const newEntry: LeaderboardEntry = {
      id: `run-${Date.now()}`,
      studentName: cleanName,
      score: finalTotal,
      wordsRead,
      micVerifiedCount: micBonusCount,
      durationSec: elapsedSec,
      stars,
      dateIso: new Date().toISOString(),
    };

    const updated = addLeaderboardEntry(newEntry);
    setLeaderboard(updated);
    setLatestEntryId(newEntry.id);
    setStage('VICTORY');
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const stepIndex =
    stage === 'STEP1_CATCH'
      ? 1
      : stage === 'STEP2_PLANT'
      ? 2
      : stage === 'STEP3_SPROUT'
      ? 3
      : stage === 'STEP4_BLOOM'
      ? 4
      : 0;

  return (
    <div className="min-h-screen flex flex-col bg-[#F6FAF2] text-[#1A3326]">
      {/* Top Navigation Bar: Strict 3-zone contract */}
      <header className="w-full bg-white/90 backdrop-blur-xs border-b border-emerald-100 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={handleRestartToTitle}
            className="font-display text-xl font-bold tracking-tight text-emerald-950 whitespace-nowrap shrink-0 cursor-pointer hover:text-emerald-700 transition-colors"
          >
            Sunflower Garden
          </button>

          {/* Zone 2: Concise single-line navigation controls */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <button
              type="button"
              onClick={() => setShowWordBank(true)}
              className="hover:text-emerald-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Word Bank
            </button>
            <button
              type="button"
              onClick={() => setShowLeaderboard(true)}
              className="hover:text-emerald-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Leaderboard
            </button>
            <button
              type="button"
              onClick={toggleMusic}
              className="hover:text-emerald-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-1.5"
            >
              <Music className="w-4 h-4 text-emerald-600" />
              {musicOn ? 'Music On' : 'Music Off'}
            </button>
            <button
              type="button"
              onClick={toggleSfx}
              className="hover:text-emerald-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-1.5"
            >
              {sfxOn ? (
                <Volume2 className="w-4 h-4 text-sky-600" />
              ) : (
                <VolumeX className="w-4 h-4 text-slate-400" />
              )}
              {sfxOn ? 'Voice On' : 'Voice Off'}
            </button>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="shrink-0">
            {stage === 'TITLE' ? (
              <button
                type="button"
                onClick={startNewGame}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Start Game
              </button>
            ) : (
              <button
                type="button"
                onClick={startNewGame}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Play Again
              </button>
            )}
          </div>
        </div>

        {/* Mobile compact utility strip */}
        <div className="flex md:hidden items-center justify-around border-t border-emerald-50 px-3 py-2 text-xs font-medium text-slate-600">
          <button
            type="button"
            onClick={() => setShowWordBank(true)}
            className="whitespace-nowrap cursor-pointer"
          >
            Word Bank
          </button>
          <button
            type="button"
            onClick={() => setShowLeaderboard(true)}
            className="whitespace-nowrap cursor-pointer"
          >
            Leaderboard
          </button>
          <button
            type="button"
            onClick={toggleMusic}
            className="whitespace-nowrap cursor-pointer"
          >
            {musicOn ? 'Music On' : 'Music Off'}
          </button>
          <button
            type="button"
            onClick={toggleSfx}
            className="whitespace-nowrap cursor-pointer"
          >
            {sfxOn ? 'Voice On' : 'Voice Off'}
          </button>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* 1. TITLE SCREEN */}
        {stage === 'TITLE' && (
          <div className="flex flex-col gap-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Left Hero Card */}
              <div className="lg:col-span-7 rounded-3xl bg-white border border-emerald-100 p-7 sm:p-10 flex flex-col justify-between shadow-xs">
                <div>
                  <div className="text-xs font-semibold text-emerald-700 mb-3">
                    English Plantation Lesson · Interactive Classroom Game
                  </div>
                  <h1 className="font-display text-4xl sm:text-5xl font-bold text-emerald-950 leading-[1.12] tracking-tight text-balance mb-4">
                    Grow Your Sunflower & Read English!
                  </h1>
                  <p className="text-base text-slate-600 leading-relaxed max-w-xl mb-6">
                    Catch seeds, soil, water, and sunshine in the garden. Plant your sunflower,
                    tap the sprout 5 times, and watch it bloom as you read each English word aloud!
                  </p>

                  {/* 4-Step Quick Roadmap */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-7 text-sm">
                    <div className="p-3.5 rounded-2xl bg-emerald-50/60 border border-emerald-100">
                      <div className="font-semibold text-emerald-950">
                        1. Catch & Read
                      </div>
                      <div className="text-xs text-slate-600 mt-0.5">
                        5 seeds, 3 soil, 1 sunshine, 2 water
                      </div>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-amber-50/60 border border-amber-100">
                      <div className="font-semibold text-amber-950">
                        2. Plant & Nurture
                      </div>
                      <div className="text-xs text-slate-600 mt-0.5">
                        Put seed in soil, add water & sun
                      </div>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-emerald-50/60 border border-emerald-100">
                      <div className="font-semibold text-emerald-950">
                        3. Sprout & Grow Into
                      </div>
                      <div className="text-xs text-slate-600 mt-0.5">
                        Tap sprout 5× & grow into sunflower
                      </div>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-amber-50/60 border border-amber-100">
                      <div className="font-semibold text-amber-950">
                        4. Sunflower Bloom
                      </div>
                      <div className="text-xs text-slate-600 mt-0.5">
                        Tap bloom, celebrate & rank up!
                      </div>
                    </div>
                  </div>
                </div>

                {/* Student Name + Start CTA */}
                <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
                  <input
                    type="text"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="Enter student name (e.g. Mia)"
                    maxLength={24}
                    aria-label="Student name"
                    className="flex-1 px-4 py-3 rounded-2xl border border-slate-200 bg-slate-50/70 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:bg-white transition-colors"
                  />
                  <button
                    type="button"
                    onClick={startNewGame}
                    className="px-7 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.99] text-white font-display text-lg font-bold shadow-sm transition-all inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
                  >
                    <Play className="w-5 h-5 fill-white" />
                    Start Garden Game
                  </button>
                </div>
              </div>

              {/* Right Mascot Visual */}
              <div className="lg:col-span-5 rounded-3xl overflow-hidden border border-amber-200/70 bg-amber-50 shadow-xs flex flex-col">
                <img
                  src={SUNFLOWER_MASCOT_SRC}
                  alt="Smiling blooming sunflower in a terracotta pot"
                  referrerPolicy="no-referrer"
                  className="w-full h-full min-h-[300px] object-cover"
                />
              </div>
            </div>

            {/* Bottom Strip: Clickable Vocabulary Preview + Quick Leaderboard Trigger */}
            <div className="rounded-3xl bg-white border border-emerald-100 p-6 shadow-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <div>
                  <h2 className="font-display text-xl font-bold text-emerald-950">
                    Today&rsquo;s 7 Plantation Words
                  </h2>
                  <p className="text-xs text-slate-500">
                    Click any word below to hear its pronunciation before starting!
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setShowWordBank(true)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:text-emerald-900 cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4" />
                    Open Flashcards
                  </button>
                  <span className="text-slate-300" aria-hidden="true">
                    ·
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowLeaderboard(true)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 hover:text-amber-900 cursor-pointer"
                  >
                    <Award className="w-4 h-4" />
                    View Leaderboard
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
                {VOCABULARY_LIST.map((vocab) => (
                  <button
                    key={vocab.key}
                    type="button"
                    onClick={() => speakEnglish(vocab.word, 0.85)}
                    className="p-3 rounded-2xl border border-slate-200/80 bg-slate-50/50 hover:bg-emerald-50/60 hover:border-emerald-200 text-left transition-colors cursor-pointer"
                  >
                    <div className="font-display text-sm font-bold text-emerald-950 truncate">
                      {vocab.word}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5 truncate">
                      {vocab.zh}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 2. ACTIVE PLAY HUD + STAGE */}
        {isPlaying && (
          <div className="flex flex-col gap-4">
            {/* Compact HUD */}
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white border border-emerald-100 px-5 py-3 shadow-xs">
              <div className="flex items-center gap-3 text-sm">
                <span className="font-display font-bold text-emerald-950">
                  {studentName.trim() || 'Sunflower Star'}
                </span>
                <span className="text-slate-300" aria-hidden="true">
                  ·
                </span>
                <span className="text-slate-600 font-medium">
                  Stage {stepIndex} / 4
                </span>
              </div>

              {/* Clean 4-step indicator */}
              <div className="hidden sm:flex items-center gap-2 text-xs font-medium text-slate-500">
                {['1. Catch', '2. Plant', '3. Sprout', '4. Bloom'].map(
                  (label, i) => {
                    const idx = i + 1;
                    const active = stepIndex === idx;
                    const done = stepIndex > idx;
                    return (
                      <React.Fragment key={label}>
                        <span
                          className={
                            active
                              ? 'text-emerald-800 font-bold'
                              : done
                              ? 'text-emerald-600'
                              : 'text-slate-400'
                          }
                        >
                          {done ? `${label} ✓` : label}
                        </span>
                        {i < 3 && (
                          <span className="text-slate-300" aria-hidden="true">
                            /
                          </span>
                        )}
                      </React.Fragment>
                    );
                  }
                )}
              </div>

              {/* Tabular Metrics */}
              <div className="flex items-center gap-5 text-sm font-mono tabular-nums">
                <div>
                  <span className="text-slate-400 text-xs mr-1.5 font-sans">
                    Words
                  </span>
                  <span className="font-bold text-slate-800">{wordsRead}</span>
                </div>
                <div>
                  <span className="text-slate-400 text-xs mr-1.5 font-sans">
                    Time
                  </span>
                  <span className="font-bold text-slate-800">
                    {formatTimer(elapsedSec)}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 text-xs mr-1.5 font-sans">
                    Score
                  </span>
                  <span className="font-bold text-amber-600">{score}</span>
                </div>
              </div>
            </div>

            {stage === 'STEP1_CATCH' && (
              <Step1CatchGame
                key={`step1-${gameRunKey}`}
                sfxEnabled={sfxOn}
                onScoreAdd={handleScoreAdd}
                onStepComplete={() => setStage('STEP2_PLANT')}
              />
            )}

            {stage === 'STEP2_PLANT' && (
              <Step2PlantStage
                key={`step2-${gameRunKey}`}
                sfxEnabled={sfxOn}
                onScoreAdd={handleScoreAdd}
                onStepComplete={() => setStage('STEP3_SPROUT')}
              />
            )}

            {(stage === 'STEP3_SPROUT' || stage === 'STEP4_BLOOM') && (
              <Step3And4GrowBloom
                key={`step34-${gameRunKey}`}
                stageMode={stage}
                sfxEnabled={sfxOn}
                onScoreAdd={handleScoreAdd}
                onEnterStep4={() => setStage('STEP4_BLOOM')}
                onFinishGame={handleFinishGame}
              />
            )}
          </div>
        )}

        {/* 3. VICTORY & LEADERBOARD CELEBRATION */}
        {stage === 'VICTORY' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Victory Summary */}
            <div className="lg:col-span-6 rounded-3xl bg-white border border-amber-200 p-7 sm:p-8 flex flex-col justify-between shadow-xs">
              <div>
                <div className="flex items-center gap-4 mb-5">
                  <img
                    src={SUNFLOWER_MASCOT_SRC}
                    alt="Blooming Sunflower"
                    referrerPolicy="no-referrer"
                    className="w-20 h-20 rounded-2xl object-cover border border-amber-200 shrink-0"
                  />
                  <div>
                    <div className="text-xs font-semibold text-emerald-700">
                      Sunflower Bloomed!
                    </div>
                    <h2 className="font-display text-3xl font-bold text-emerald-950 leading-tight">
                      Great Job, {studentName.trim() || 'Sunflower Star'}!
                    </h2>
                  </div>
                </div>

                {/* Stars */}
                <div className="flex items-center gap-1.5 mb-5">
                  {[1, 2, 3].map((starIdx) => {
                    const earned =
                      score >= 480 ? 3 : score >= 380 ? 2 : 1;
                    return (
                      <Star
                        key={starIdx}
                        className={`w-7 h-7 ${
                          starIdx <= earned
                            ? 'text-amber-500 fill-amber-400'
                            : 'text-slate-200 fill-slate-100'
                        }`}
                      />
                    );
                  })}
                  <span className="ml-2 text-sm font-semibold text-slate-600">
                    Total Score:{' '}
                    <span className="font-mono text-lg text-emerald-800 font-bold tabular-nums">
                      {score}
                    </span>
                  </span>
                </div>

                {/* Clean 3-metric row */}
                <div className="grid grid-cols-3 gap-3 mb-6">
                  <div className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-100">
                    <div className="text-xs text-slate-500">Words Read</div>
                    <div className="font-mono text-2xl font-bold text-emerald-950 tabular-nums mt-0.5">
                      {wordsRead}
                    </div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-sky-50/70 border border-sky-100">
                    <div className="text-xs text-slate-500">Time</div>
                    <div className="font-mono text-2xl font-bold text-sky-950 tabular-nums mt-0.5">
                      {formatTimer(elapsedSec)}
                    </div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-100">
                    <div className="text-xs text-slate-500">Speed Bonus</div>
                    <div className="font-mono text-2xl font-bold text-amber-900 tabular-nums mt-0.5">
                      +{lastSpeedBonus}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={startNewGame}
                  className="flex-1 py-3.5 px-5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-display text-lg font-bold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <RotateCcw className="w-5 h-5" />
                  Play Again
                </button>
                <button
                  type="button"
                  onClick={handleRestartToTitle}
                  className="py-3.5 px-5 rounded-2xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 text-sm font-semibold transition-colors cursor-pointer"
                >
                  Switch Student
                </button>
              </div>
            </div>

            {/* Right Top-5 Class Leaderboard Preview */}
            <div className="lg:col-span-6 rounded-3xl bg-white border border-emerald-100 p-7 sm:p-8 flex flex-col justify-between shadow-xs">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-display text-2xl font-bold text-emerald-950">
                    Class Leaderboard
                  </h3>
                  <button
                    type="button"
                    onClick={() => setShowLeaderboard(true)}
                    className="text-xs font-semibold text-emerald-700 hover:text-emerald-900 cursor-pointer"
                  >
                    View All ({leaderboard.length})
                  </button>
                </div>

                <div className="divide-y divide-slate-100">
                  {leaderboard.slice(0, 5).map((entry, idx) => {
                    const isMine = entry.id === latestEntryId;
                    return (
                      <div
                        key={entry.id}
                        className={`py-3 px-3 rounded-xl flex items-center justify-between gap-4 ${
                          isMine ? 'bg-amber-50/90 font-semibold' : ''
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="font-mono text-xs text-slate-500 w-7 tabular-nums">
                            #{idx + 1}
                          </span>
                          <span className="text-sm text-slate-900 truncate">
                            {entry.studentName}
                            {isMine && (
                              <span className="ml-1.5 text-xs text-amber-700">
                                (New!)
                              </span>
                            )}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 shrink-0">
                          <span className="text-xs font-mono text-slate-500 tabular-nums">
                            {entry.durationSec}s
                          </span>
                          <span className="font-mono text-sm font-bold text-emerald-800 tabular-nums">
                            {entry.score} pts
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowWordBank(true)}
                className="mt-6 w-full py-3 px-4 rounded-2xl border border-emerald-200 bg-emerald-50/50 hover:bg-emerald-100/60 text-emerald-900 text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                Review All 7 Words
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Modals */}
      <WordBankModal
        isOpen={showWordBank}
        onClose={() => setShowWordBank(false)}
      />

      <LeaderboardModal
        isOpen={showLeaderboard}
        entries={leaderboard}
        highlightId={latestEntryId}
        onClearAll={() => setLeaderboard(clearLeaderboard())}
        onClose={() => setShowLeaderboard(false)}
      />
    </div>
  );
}
