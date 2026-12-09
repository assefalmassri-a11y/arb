import { LESSONS, type Lesson } from './lessons';
import type { Tri } from './lesson-helpers';
import type { Progress } from './progress';
import { canPlay } from './audio';
import { meaningQuestion, sayQuestion, letterQuestion, listenQuestion, shuffle } from './exercises';
import type { ChoiceStep } from './quiz';
import type { GlossLocale } from './i18n';

/**
 * The lesson path in levels. Each level ends with a test; passing it unlocks
 * the next level and gives a certificate. Levels are cut by their last lesson
 * id, so lessons added inside a level join it automatically.
 */
export type Level = { n: number; title: Tri; last: string };

export const LEVELS: Level[] = [
  { n: 1, title: { en: 'Level 1: First steps', sv: 'Nivå 1: Första stegen', ar: 'المستوى الأول: الخطوات الأولى' }, last: 'l-numbers-100' },
  { n: 2, title: { en: 'Level 2: Everyday Arabic', sv: 'Nivå 2: Vardagsarabiska', ar: 'المستوى الثاني: العربية اليومية' }, last: 'l-review' },
  { n: 3, title: { en: 'Level 3: Real life', sv: 'Nivå 3: Verkliga livet', ar: 'المستوى الثالث: من الحياة' }, last: LESSONS[LESSONS.length - 1].id },
];

export const TEST_SIZE = 15;
export const PASS_MARK = 80;
export const testId = (n: number) => `test-level${n}`;

/** Lessons of each level, in path order. */
export function levelLessons(n: number): Lesson[] {
  const ends = LEVELS.map((l) => LESSONS.findIndex((x) => x.id === l.last));
  const start = n === 1 ? 0 : ends[n - 2] + 1;
  return LESSONS.slice(start, ends[n - 1] + 1);
}

export function levelOf(lessonId: string): number {
  return LEVELS.find((l) => levelLessons(l.n).some((x) => x.id === lessonId))?.n ?? LEVELS.length;
}

export function passed(p: Progress | null, n: number): boolean {
  return (p?.lessons[testId(n)]?.best ?? 0) >= PASS_MARK;
}

/** A level is open when it is the first, the one before was passed, or the account unlocks all. */
export function levelOpen(p: Progress | null, n: number): boolean {
  return n === 1 || !!p?.unlockAll || passed(p, n - 1);
}

/** The test opens once every lesson of the level is done. */
export function testOpen(p: Progress | null, n: number): boolean {
  return !!p?.unlockAll || levelLessons(n).every((l) => p?.lessons[l.id]);
}

/** 15 mixed questions from the level's words: meaning, saying, listening, letters. */
export function testSteps(n: number, gl: GlossLocale, rand: () => number): ChoiceStep[] {
  const words = levelLessons(n).flatMap((l) => l.words);
  const pool = (id: string) => levelLessons(n).find((l) => l.words.some((w) => w.id === id))!.words;
  return shuffle(words, rand)
    .slice(0, TEST_SIZE)
    .map((w, i) => {
      const sib = pool(w.id);
      if (w.letter) return letterQuestion(w, sib, rand);
      if (i % 3 === 2 && canPlay(w.id)) return listenQuestion(w, sib, gl, rand);
      return i % 3 === 1 ? sayQuestion(w, sib, gl, rand) : meaningQuestion(w, sib, gl, rand);
    }) as ChoiceStep[];
}
