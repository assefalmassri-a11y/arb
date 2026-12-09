import { LESSONS, type Word } from './lessons';
import type { Progress } from './progress';
import { shuffle } from './exercises';

/**
 * Dictation: hear a word, write it. Vowel marks are optional, and the
 * hamza seat on alif (أ إ آ) may be written as a plain ا.
 */

const MARKS = /[ً-ٰٟـ]/g; // harakat, shadda, sukun, dagger alif, tatweel
const ARABIC_WORD = /^[ء-ي]+$/;

/** Letters only: no vowel marks, single spaces. */
export function bare(s: string): string {
  return s.replace(MARKS, '').replace(/\s+/g, ' ').trim();
}

const plainAlif = (s: string) => s.replace(/[أإآ]/g, 'ا');

/** 'exact' when the letters match, 'close' when only an alif's hamza differs. */
export function checkSpelling(typed: string, answer: string): 'exact' | 'close' | 'wrong' {
  const a = bare(typed);
  const b = bare(answer);
  if (a === b) return 'exact';
  if (plainAlif(a) === plainAlif(b)) return 'close';
  return 'wrong';
}

/** Single words of 2–7 letters from lessons the learner has done (or the first lessons). */
export function dictationWords(p: Progress, canPlay: (id: string) => boolean, rand: () => number, count = 8): Word[] {
  const done = LESSONS.filter((l) => p.lessons[l.id]);
  const lessons = done.length >= 3 ? done : LESSONS.slice(0, 15);
  const seen = new Set<string>();
  const pool = lessons
    .flatMap((l) => l.words)
    .filter((w) => {
      const b = bare(w.ar);
      if (w.letter || !ARABIC_WORD.test(b) || b.length < 2 || b.length > 7 || seen.has(b) || !canPlay(w.id)) return false;
      seen.add(b);
      return true;
    });
  return shuffle(pool, rand).slice(0, count);
}

/** On-screen keyboard rows, in alphabet order so beginners can find letters. */
export const KEY_ROWS = [
  ['ا', 'ب', 'ت', 'ث', 'ج', 'ح', 'خ'],
  ['د', 'ذ', 'ر', 'ز', 'س', 'ش', 'ص'],
  ['ض', 'ط', 'ظ', 'ع', 'غ', 'ف', 'ق'],
  ['ك', 'ل', 'م', 'ن', 'ه', 'و', 'ي'],
  ['ء', 'أ', 'إ', 'آ', 'ؤ', 'ئ', 'ى', 'ة'],
];
