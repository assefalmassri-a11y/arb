'use client';

import { useEffect, useState } from 'react';
import { LESSONS } from './lessons';
import { LEVELS, levelLessons, passed } from './levels';
import { STORIES } from './stories';
import { TOPICS, topicProgressId } from './grammar';
import { ALPHABET } from './alphabet';
import { writeId } from './tracing';
import { DAILY_GOAL, WRITE_MEMORY, dayKey, loadProgress, useProgress, type Progress } from './progress';

/**
 * Badges are worked out from the saved progress (lessons, review, points), so
 * they need no table of their own and follow the account to any device.
 * Once earned, a badge is kept on this device even if the number behind it
 * later drops (a word slipping back in review, for example).
 */
export type BadgeKind =
  | 'firstLesson'
  | 'letters'
  | 'level'
  | 'perfect'
  | 'streak'
  | 'goalDays'
  | 'words'
  | 'xp'
  | 'story'
  | 'allStories'
  | 'grammar'
  | 'dictation'
  | 'write'
  | 'writeMemory';

export type Badge = {
  id: string;
  kind: BadgeKind;
  icon: string;
  /** Count needed. */
  target: number;
  /** Number shown in the title and description as {n} (the target, or the level). */
  n: number;
  /** Current count, from the progress. */
  value: (p: Progress) => number;
};

const done = (p: Progress, ids: string[]) => ids.filter((id) => p.lessons[id]).length;
const lessonIds = new Set(LESSONS.map((l) => l.id));
const letterLessonIds = LESSONS.filter((l) => l.kind === 'letters').map((l) => l.id);
const storyIds = STORIES.map((s) => s.id);
const grammarIds = TOPICS.map((t) => topicProgressId(t.id));
const writeIds = ALPHABET.map(writeId);

/** Longest run of days in a row that reached `min` points. */
export function bestRun(p: Progress, min = 1): number {
  const days = Object.entries(p.xp ?? {})
    .filter(([, v]) => v >= min)
    .map(([k]) => k)
    .sort();
  let best = 0;
  let run = 0;
  let prev = '';
  for (const k of days) {
    if (prev) {
      const [y, m, d] = prev.split('-').map(Number);
      run = dayKey(new Date(y, m - 1, d + 1).getTime()) === k ? run + 1 : 1;
    } else run = 1;
    best = Math.max(best, run);
    prev = k;
  }
  return best;
}

/** Words answered right at least once (still in review past the first step). */
export const wordsLearned = (p: Progress) => Object.values(p.review).filter((r) => r.stage >= 1).length;
export const totalXp = (p: Progress) => Object.values(p.xp ?? {}).reduce((a, b) => a + b, 0);

const tiers = (kind: BadgeKind, icon: string, targets: number[], value: (p: Progress) => number): Badge[] =>
  targets.map((target) => ({ id: `${kind}-${target}`, kind, icon, target, n: target, value }));

export const BADGES: Badge[] = [
  { id: 'first-lesson', kind: 'firstLesson', icon: '🌱', target: 1, n: 1, value: (p) => Object.keys(p.lessons).filter((id) => lessonIds.has(id)).length },
  { id: 'letters', kind: 'letters', icon: '🔤', target: letterLessonIds.length, n: letterLessonIds.length, value: (p) => done(p, letterLessonIds) },
  ...LEVELS.map((lv): Badge => {
    const ids = levelLessons(lv.n).map((l) => l.id);
    return {
      id: `level-${lv.n}`,
      kind: 'level',
      icon: '🎓',
      target: ids.length,
      n: lv.n,
      // Lessons of the level done; passing the level test counts as all of them.
      value: (p) => (passed(p, lv.n) ? ids.length : done(p, ids)),
    };
  }),
  { id: 'perfect', kind: 'perfect', icon: '💯', target: 1, n: 1, value: (p) => Object.entries(p.lessons).filter(([id, r]) => lessonIds.has(id) && r.best >= 100).length },
  ...tiers('streak', '🔥', [3, 7, 30], (p) => bestRun(p)),
  ...tiers('goalDays', '🎯', [7], (p) => Object.values(p.xp ?? {}).filter((v) => v >= DAILY_GOAL).length),
  ...tiers('words', '🧠', [25, 100, 200], wordsLearned),
  ...tiers('xp', '⭐', [100, 500, 1000, 5000], totalXp),
  { id: 'story', kind: 'story', icon: '📖', target: 1, n: 1, value: (p) => done(p, storyIds) },
  { id: 'all-stories', kind: 'allStories', icon: '📚', target: storyIds.length, n: storyIds.length, value: (p) => done(p, storyIds) },
  { id: 'grammar', kind: 'grammar', icon: '🧩', target: grammarIds.length, n: grammarIds.length, value: (p) => done(p, grammarIds) },
  { id: 'dictation', kind: 'dictation', icon: '🎧', target: 1, n: 1, value: (p) => (p.lessons['dictation'] ? 1 : 0) },
  { id: 'write-10', kind: 'write', icon: '✏️', target: 10, n: 10, value: (p) => done(p, writeIds) },
  {
    id: 'write-memory',
    kind: 'writeMemory',
    icon: '🖋️',
    target: writeIds.length,
    n: writeIds.length,
    value: (p) => writeIds.filter((id) => (p.lessons[id]?.best ?? 0) >= WRITE_MEMORY).length,
  },
];

/** Badge id -> when it was first seen earned on this device. */
export type Earned = Record<string, number>;
const KEY = 'awm-badges-v1';

export function loadEarned(): Earned | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Earned) : null;
  } catch {
    return null;
  }
}

function saveEarned(e: Earned) {
  try {
    localStorage.setItem(KEY, JSON.stringify(e));
  } catch {
    /* storage unavailable */
  }
  window.dispatchEvent(new Event('awm-badges'));
}

/** Progress toward one badge, 0..1. */
export const ratio = (b: Badge, p: Progress) => Math.min(1, b.value(p) / b.target);

/**
 * Records badges earned now. Returns the ones that are new since last time,
 * and whether this was the first check on this device (nothing stored yet).
 */
export function checkBadges(p: Progress = loadProgress(), now = Date.now()): { fresh: Badge[]; first: boolean } {
  const stored = loadEarned();
  const e: Earned = { ...(stored ?? {}) };
  const fresh = BADGES.filter((b) => !e[b.id] && b.value(p) >= b.target);
  if (!fresh.length && stored) return { fresh, first: false };
  for (const b of fresh) e[b.id] = now;
  saveEarned(e);
  return { fresh, first: !stored };
}

/** React hook: progress and earned badges, or null before hydration. */
export function useBadges(): { p: Progress; earned: Earned } | null {
  const p = useProgress();
  const [earned, setEarned] = useState<Earned | null>(null);
  useEffect(() => {
    const refresh = () => setEarned(loadEarned() ?? {});
    refresh();
    window.addEventListener('awm-badges', refresh);
    return () => window.removeEventListener('awm-badges', refresh);
  }, []);
  if (!p || !earned) return null;
  // Count badges earned by the current progress too, before the checker has stored them.
  const all = { ...earned };
  for (const b of BADGES) if (!all[b.id] && b.value(p) >= b.target) all[b.id] = Date.now();
  return { p, earned: all };
}
