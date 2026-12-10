'use client';
import { useEffect, useState } from 'react';

/**
 * Vowel marks (تشكيل) on or off, for the whole site.
 * "plain" (the default) hides the marks: new learners read the words as they
 * are usually written. "marks" shows every fatḥa, kasra, ḍamma, sukūn,
 * shadda and tanwīn, for learners who are ready for them.
 * The content keeps its marks; components/MarksMode.tsx removes them from
 * the page's text when "plain" is chosen. Parts that teach the marks (Learn
 * to read, the vowel-marks lesson, letter sounds) are marked data-marks and
 * always show them. The choice is remembered on this device.
 *
 * Finishing the vowel-marks lesson (lesson 11) switches to "marks" once, by
 * itself (the learner asked for this); the button can switch back any time.
 */
export type MarksMode = 'plain' | 'marks';

const KEY = 'awm-marks';
/** Set once the automatic switch after the vowel-marks lesson has happened. */
const AUTO_KEY = 'awm-marks-auto';
/** The lesson that teaches the marks: finishing it moves the learner to the advanced mode. */
export const MARKS_LESSON_ID = 'l-marks';
let mode: MarksMode = 'plain';
const listeners = new Set<() => void>();

if (typeof window !== 'undefined') {
  try {
    if (localStorage.getItem(KEY) === 'marks') mode = 'marks';
  } catch {}
}

/** Harakat, tanwīn, shadda, sukūn and the small (dagger) alif. */
export const MARKS = /[ً-ٰٟ]/g;

export function stripMarks(s: string) {
  return s.replace(MARKS, '');
}

export function getMarksMode(): MarksMode {
  return mode;
}

export function setMarksMode(next: MarksMode) {
  mode = next;
  try {
    localStorage.setItem(KEY, next);
  } catch {}
  listeners.forEach((f) => f());
}

/** Switches to the advanced mode the first time the vowel-marks lesson is found finished. */
export function autoAdvance(lessonsDone: Record<string, unknown>) {
  if (!(MARKS_LESSON_ID in lessonsDone)) return;
  try {
    if (localStorage.getItem(AUTO_KEY)) return;
    localStorage.setItem(AUTO_KEY, '1');
  } catch {
    return;
  }
  if (mode !== 'marks') setMarksMode('marks');
}

/** React hook: the current mode. Always "marks" on the server, where the text is rendered in full. */
export function useMarksMode(): MarksMode {
  const [m, setM] = useState<MarksMode>('marks');
  useEffect(() => {
    const update = () => setM(mode);
    update();
    listeners.add(update);
    return () => {
      listeners.delete(update);
    };
  }, []);
  return m;
}
