import type { Lesson, Word } from './lessons';
import { tx, type GlossLocale } from './i18n';
import { canPlay, hasRecording } from './audio';

export type Choice = { id: string; label: string; arabic: boolean };

export type Step =
  | { type: 'learn'; word: Word }
  | { type: 'dialogue' }
  | {
      type: 'choice';
      prompt: 'whatMeans' | 'howSay' | 'whichLetter' | 'listenPick';
      /** Replaces the standard prompt text (Practice area questions). */
      promptText?: string;
      word: Word;
      show: string;
      showArabic: boolean;
      choices: Choice[];
      answer: string;
    }
  | { type: 'match'; words: Word[] }
  /** Say a word aloud, hear yourself next to the recording. Not scored. */
  | { type: 'speak'; word: Word };

/** Small seeded PRNG so a lesson's order is stable during one attempt. */
export function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return ((s >>> 0) % 100000) / 100000;
  };
}

export function shuffle<T>(arr: T[], rand: () => number): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pickDistractors(word: Word, pool: Word[], n: number, rand: () => number) {
  return shuffle(
    pool.filter((x) => x.id !== word.id),
    rand,
  ).slice(0, n);
}

export function meaningQuestion(word: Word, pool: Word[], gl: GlossLocale, rand: () => number): Step {
  const opts = shuffle([word, ...pickDistractors(word, pool, 3, rand)], rand);
  return {
    type: 'choice',
    prompt: 'whatMeans',
    word,
    show: word.ar,
    showArabic: true,
    choices: opts.map((o) => ({ id: o.id, label: tx(o, gl), arabic: false })),
    answer: word.id,
  };
}

export function sayQuestion(word: Word, pool: Word[], gl: GlossLocale, rand: () => number): Step {
  const opts = shuffle([word, ...pickDistractors(word, pool, 3, rand)], rand);
  return {
    type: 'choice',
    prompt: 'howSay',
    word,
    show: tx(word, gl),
    showArabic: false,
    choices: opts.map((o) => ({ id: o.id, label: o.ar, arabic: true })),
    answer: word.id,
  };
}

/** Hear the recording, pick the meaning. Only for words that have audio. */
export function listenQuestion(word: Word, pool: Word[], gl: GlossLocale, rand: () => number): Step {
  return { ...(meaningQuestion(word, pool, gl, rand) as Extract<Step, { type: 'choice' }>), prompt: 'listenPick', show: '' };
}

export function letterQuestion(word: Word, pool: Word[], rand: () => number): Step {
  const opts = shuffle([word, ...pickDistractors(word, pool, 3, rand)], rand);
  return {
    type: 'choice',
    prompt: 'whichLetter',
    word,
    show: word.latin,
    showArabic: false,
    choices: opts.map((o) => ({ id: o.id, label: o.ar, arabic: true })),
    answer: word.id,
  };
}

/** Builds the full step list for one attempt at a lesson. */
export function buildSteps(lesson: Lesson, gl: GlossLocale, seed: number): Step[] {
  const rand = rng(seed);
  const steps: Step[] = lesson.words.map((word) => ({ type: 'learn', word }));
  if (lesson.dialogue) steps.push({ type: 'dialogue' });

  const pool = lesson.words;
  const practice: Step[] = [];
  if (lesson.kind === 'letters') {
    for (const word of pool) practice.push(letterQuestion(word, pool, rand));
    // Example-word meaning check using the letter's example word.
    const examples: Word[] = pool.map((x) => ({
      id: `${x.id}-ex`,
      ar: x.letter!.example.ar,
      latin: x.letter!.example.latin,
      en: x.letter!.example.en,
      sv: x.letter!.example.sv,
    }));
    practice.push({ type: 'match', words: shuffle(pool, rand).slice(0, 4) });
    for (const ex of shuffle(examples, rand).slice(0, 2)) practice.push(meaningQuestion(ex, examples, gl, rand));
  } else {
    for (const word of pool) practice.push(meaningQuestion(word, pool, gl, rand));
    for (const word of shuffle(pool, rand).slice(0, 3)) practice.push(sayQuestion(word, pool, gl, rand));
    practice.push({ type: 'match', words: shuffle(pool, rand).slice(0, 4) });
    // Listening: up to 3 words that have a recording.
    for (const word of shuffle(pool.filter((x) => canPlay(x.id)), rand).slice(0, 3)) practice.push(listenQuestion(word, pool, gl, rand));
  }
  const out = [...steps, ...shuffle(practice, rand)];
  // Speaking: one word near the end, prefer one with a recording to compare against.
  if (lesson.kind !== 'letters' && pool.length) {
    const withAudio = pool.filter((x) => hasRecording(x.id));
    const word = shuffle(withAudio.length ? withAudio : pool, rand)[0];
    out.splice(out.length - 1, 0, { type: 'speak', word });
  }
  return out;
}
