'use client';

import { useEffect, useState, useCallback } from 'react';

/**
 * Local progress store. In the prototype everything lives in localStorage on
 * this device. The shape mirrors the planned `user_progress` and `review_items`
 * tables so it can be synced to a backend later.
 */
export type ReviewItem = { stage: number; due: number; t?: number /* last changed */ };
export type Progress = {
  version: 1;
  lessons: Record<string, { best: number; completedAt: number }>;
  review: Record<string, ReviewItem>;
  prefs: { showLatin: boolean; showGloss: boolean };
};

const KEY = 'awm-progress-v1';
const DAY = 24 * 60 * 60 * 1000;
/** Days until next review for each stage (Leitner-style). */
export const INTERVALS_DAYS = [0, 1, 3, 7, 14, 30, 60];

export function emptyProgress(): Progress {
  return { version: 1, lessons: {}, review: {}, prefs: { showLatin: true, showGloss: true } };
}

export function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return emptyProgress();
    const p = JSON.parse(raw) as Progress;
    if (p.version !== 1) return emptyProgress();
    return { ...emptyProgress(), ...p, prefs: { ...emptyProgress().prefs, ...p.prefs } };
  } catch {
    return emptyProgress();
  }
}

export function save(p: Progress) {
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    /* storage unavailable (private mode); progress lasts this session only */
  }
  window.dispatchEvent(new Event('awm-progress'));
}

export function scheduleReview(p: Progress, wordId: string, correct: boolean, now = Date.now()): Progress {
  const cur = p.review[wordId] ?? { stage: 0, due: now };
  const stage = correct ? Math.min(cur.stage + 1, INTERVALS_DAYS.length - 1) : 0;
  const due = correct ? now + INTERVALS_DAYS[stage] * DAY : now + 10 * 60 * 1000;
  return { ...p, review: { ...p.review, [wordId]: { stage, due, t: now } } };
}

export function completeLesson(lessonId: string, score: number, results: Record<string, boolean>) {
  let p = loadProgress();
  const prev = p.lessons[lessonId]?.best ?? 0;
  p = { ...p, lessons: { ...p.lessons, [lessonId]: { best: Math.max(prev, score), completedAt: Date.now() } } };
  for (const [id, ok] of Object.entries(results)) {
    // Only add new words or reset missed ones; don't fast-forward words already in review.
    if (!p.review[id] || !ok) p = scheduleReview(p, id, ok);
  }
  save(p);
}

export function recordReview(wordId: string, correct: boolean) {
  save(scheduleReview(loadProgress(), wordId, correct));
}

export function setPrefs(prefs: Partial<Progress['prefs']>) {
  const p = loadProgress();
  save({ ...p, prefs: { ...p.prefs, ...prefs } });
}

export function resetProgress() {
  save(emptyProgress());
}

/** React hook: current progress, or null before hydration. */
export function useProgress(): Progress | null {
  const [p, setP] = useState<Progress | null>(null);
  const refresh = useCallback(() => setP(loadProgress()), []);
  useEffect(() => {
    refresh();
    window.addEventListener('awm-progress', refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener('awm-progress', refresh);
      window.removeEventListener('storage', refresh);
    };
  }, [refresh]);
  return p;
}

export function dueWordIds(p: Progress, now = Date.now()): string[] {
  return Object.entries(p.review)
    .filter(([, r]) => r.due <= now)
    .sort((a, b) => a[1].due - b[1].due)
    .map(([id]) => id);
}
