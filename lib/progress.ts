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
  /** True while signed in to an account: every lesson is open (set and cleared in components/Account.tsx). */
  unlockAll?: boolean;
  /** Points earned per local day, keyed YYYY-MM-DD. */
  xp?: Record<string, number>;
  /** "My mistakes": words answered wrong, until answered right twice. Device only. */
  mistakes?: Record<string, Mistake>;
};
/** n: times missed, t: last missed, ok: right answers since. */
export type Mistake = { n: number; t: number; ok: number };
/** Right answers in a row that take a word off the mistakes list. */
export const MISTAKE_CLEAR = 2;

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

/** Points needed each day to keep the streak goal. */
export const DAILY_GOAL = 30;
export const XP_LESSON = 10;
export const XP_CORRECT = 2;
export const XP_STORY = 10;
export const XP_WRITE = 2;

export function dayKey(t = Date.now()): string {
  const d = new Date(t);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function addXp(p: Progress, n: number, now = Date.now()): Progress {
  if (n <= 0) return p;
  const k = dayKey(now);
  const xp = { ...(p.xp ?? {}) };
  xp[k] = (xp[k] ?? 0) + n;
  return { ...p, xp };
}

/** Total points, today's points, and the run of days in a row with any points. */
export function stats(p: Progress, now = Date.now()) {
  const xp = p.xp ?? {};
  const total = Object.values(xp).reduce((a, b) => a + b, 0);
  const today = xp[dayKey(now)] ?? 0;
  let streak = 0;
  // A streak still counts if today is not done yet but yesterday was.
  const d = new Date(now);
  if (!today) d.setDate(d.getDate() - 1);
  while ((xp[dayKey(d.getTime())] ?? 0) > 0) {
    streak++;
    d.setDate(d.getDate() - 1);
  }
  return { total, today, streak, goal: DAILY_GOAL };
}

export function scheduleReview(p: Progress, wordId: string, correct: boolean, now = Date.now()): Progress {
  const cur = p.review[wordId] ?? { stage: 0, due: now };
  const stage = correct ? Math.min(cur.stage + 1, INTERVALS_DAYS.length - 1) : 0;
  const due = correct ? now + INTERVALS_DAYS[stage] * DAY : now + 10 * 60 * 1000;
  return { ...p, review: { ...p.review, [wordId]: { stage, due, t: now } } };
}

/** Saves the lesson and returns the points it earned. */
/** Updates the mistakes list for one answer: a miss adds the word, enough right answers remove it. */
export function trackMistake(p: Progress, id: string, correct: boolean, now = Date.now()): Progress {
  const all = { ...(p.mistakes ?? {}) };
  const cur = all[id];
  if (!correct) all[id] = { n: (cur?.n ?? 0) + 1, t: now, ok: 0 };
  else if (cur) {
    if (cur.ok + 1 >= MISTAKE_CLEAR) delete all[id];
    else all[id] = { ...cur, ok: cur.ok + 1 };
  } else return p;
  return { ...p, mistakes: all };
}

/** Records an answer outside lessons and review (dictation, level tests): mistakes list only. */
export function recordAnswer(id: string, correct: boolean) {
  save(trackMistake(loadProgress(), id, correct));
}

export function completeLesson(lessonId: string, score: number, results: Record<string, boolean>): number {
  let p = loadProgress();
  const earned = XP_LESSON + XP_CORRECT * Object.values(results).filter(Boolean).length;
  p = addXp(p, earned);
  const prev = p.lessons[lessonId]?.best ?? 0;
  p = { ...p, lessons: { ...p.lessons, [lessonId]: { best: Math.max(prev, score), completedAt: Date.now() } } };
  for (const [id, ok] of Object.entries(results)) {
    // Only add new words or reset missed ones; don't fast-forward words already in review.
    if (!p.review[id] || !ok) p = scheduleReview(p, id, ok);
    p = trackMistake(p, id, ok);
  }
  save(p);
  return earned;
}

/**
 * Marks a story as read (kept with the lessons, so it syncs the same way).
 * Points only the first time. Returns the points earned.
 */
export function completeStory(storyId: string): number {
  let p = loadProgress();
  const first = !p.lessons[storyId];
  if (first) p = addXp(p, XP_STORY);
  p = { ...p, lessons: { ...p.lessons, [storyId]: { best: 100, completedAt: Date.now() } } };
  save(p);
  return first ? XP_STORY : 0;
}

/**
 * Saves a Practice-area round (grammar topic, verb or number drill, level
 * test) with the lessons, so it syncs the same way. Returns the points earned.
 */
export function completePractice(id: string, score: number, correct: number): number {
  let p = loadProgress();
  const earned = XP_LESSON + XP_CORRECT * correct;
  p = addXp(p, earned);
  const prev = p.lessons[id]?.best ?? 0;
  p = { ...p, lessons: { ...p.lessons, [id]: { best: Math.max(prev, score), completedAt: Date.now() } } };
  save(p);
  return earned;
}

/** Best result kept for a written letter: traced over the guide, or written from memory. */
export const WRITE_TRACED = 50;
export const WRITE_MEMORY = 100;

/**
 * Saves a letter written correctly (kept with the lessons, like stories).
 * Points only when it beats the best so far. Returns the points earned.
 */
export function completeWriting(writeId: string, fromMemory: boolean): number {
  let p = loadProgress();
  const score = fromMemory ? WRITE_MEMORY : WRITE_TRACED;
  const prev = p.lessons[writeId]?.best ?? 0;
  if (score <= prev) return 0;
  p = addXp(p, XP_WRITE);
  p = { ...p, lessons: { ...p.lessons, [writeId]: { best: score, completedAt: Date.now() } } };
  save(p);
  return XP_WRITE;
}

export function recordReview(wordId: string, correct: boolean) {
  save(trackMistake(addXp(scheduleReview(loadProgress(), wordId, correct), correct ? XP_CORRECT : 0), wordId, correct));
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
