import { LeaderboardEntry } from '../types/game';

const STORAGE_KEY = 'sunflower_garden_leaderboard_v1';

const INITIAL_SAMPLE_ENTRIES: LeaderboardEntry[] = [
  {
    id: 'demo-1',
    studentName: 'Emma',
    score: 520,
    wordsRead: 20,
    micVerifiedCount: 6,
    durationSec: 78,
    stars: 3,
    dateIso: '2026-12-10T09:15:00.000Z',
    isDemo: true,
  },
  {
    id: 'demo-2',
    studentName: 'Lucas',
    score: 480,
    wordsRead: 20,
    micVerifiedCount: 4,
    durationSec: 89,
    stars: 3,
    dateIso: '2026-12-10T09:22:00.000Z',
    isDemo: true,
  },
  {
    id: 'demo-3',
    studentName: 'Sophia',
    score: 430,
    wordsRead: 20,
    micVerifiedCount: 2,
    durationSec: 105,
    stars: 2,
    dateIso: '2026-12-10T09:30:00.000Z',
    isDemo: true,
  },
];

export function loadLeaderboard(): LeaderboardEntry[] {
  if (typeof window === 'undefined') return INITIAL_SAMPLE_ENTRIES;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_SAMPLE_ENTRIES));
      return INITIAL_SAMPLE_ENTRIES;
    }
    const parsed = JSON.parse(raw) as LeaderboardEntry[];
    if (!Array.isArray(parsed)) return INITIAL_SAMPLE_ENTRIES;
    return sortLeaderboard(parsed);
  } catch {
    return INITIAL_SAMPLE_ENTRIES;
  }
}

export function sortLeaderboard(entries: LeaderboardEntry[]): LeaderboardEntry[] {
  return [...entries].sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.durationSec - b.durationSec;
  });
}

export function addLeaderboardEntry(entry: LeaderboardEntry): LeaderboardEntry[] {
  const current = loadLeaderboard();
  const updated = sortLeaderboard([...current, entry]).slice(0, 30);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // ignore storage quota issues
  }
  return updated;
}

export function clearLeaderboard(): LeaderboardEntry[] {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
  } catch {
    // ignore
  }
  return [];
}
