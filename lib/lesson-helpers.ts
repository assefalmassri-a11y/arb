import type { Lesson, Word, DialogueLine } from './lessons';

/** Shared builders for lesson content files (lessons-level1.ts, lessons-life.ts). */

export type Tri = { en: string; sv: string; ar: string };

export const w = (id: string, ar: string, latin: string, en: string, sv: string, note?: Tri): Word => ({ id, ar, latin, en, sv, note });
export const d = (speaker: 'A' | 'B', ar: string, latin: string, en: string, sv: string): DialogueLine => ({ speaker, ar, latin, en, sv });

/** `number` is assigned from the lesson's position in LESSONS. */
export const lesson = (
  slug: string,
  minutes: number,
  title: Tri,
  objective: Tri,
  words: Word[],
  dialogue?: DialogueLine[],
): Lesson => ({ id: `l-${slug}`, number: 0, kind: 'phrases', minutes, title, objective, words, dialogue });
