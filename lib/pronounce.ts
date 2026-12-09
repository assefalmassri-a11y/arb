import { LESSONS, type Word } from './lessons';
import type { Progress } from './progress';
import { shuffle } from './exercises';
import { bare } from './dictation';
import { numberWord } from './numbers';

/**
 * Pronunciation check with the browser's speech recognition (Web Speech API).
 * The learner says a word, the browser writes down what it heard in Arabic,
 * and we compare that with the target, ignoring vowel marks and small
 * spelling differences (hamza seats, tāʾ marbūṭa, alif maqṣūra).
 *
 * Works in Chrome, Edge and Samsung Internet, and in Safari 14.5+. Firefox has
 * no speech recognition, so callers show a fallback message there.
 * Chrome sends the audio to its speech service to transcribe it.
 */

type Recognition = {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  start(): void;
  abort(): void;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
};
type RecognitionCtor = new () => Recognition;

function ctor(): RecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

/** True when this browser can turn speech into text. False on the server. */
export function canRecognize(): boolean {
  return ctor() !== null;
}

export type ListenError = 'blocked' | 'no-speech' | 'network' | 'unsupported' | 'other';

/** Starts listening once. Resolves with what was heard (best guess first). Call the returned abort() to cancel. */
export function listenOnce(): { result: Promise<string[]>; abort: () => void } {
  const C = ctor();
  if (!C) return { result: Promise.reject<string[]>('unsupported' as ListenError), abort: () => {} };
  const r = new C();
  r.lang = 'ar-SA';
  r.interimResults = false;
  r.continuous = false;
  r.maxAlternatives = 5;
  const result = new Promise<string[]>((resolve, reject) => {
    let heard: string[] = [];
    let failed: ListenError | null = null;
    r.onresult = (e) => {
      const first = e.results[0];
      heard = first ? Array.from(first, (a) => a.transcript) : [];
    };
    r.onerror = (e) => {
      failed =
        e.error === 'not-allowed' || e.error === 'service-not-allowed' || e.error === 'audio-capture'
          ? 'blocked'
          : e.error === 'no-speech' || e.error === 'aborted'
            ? 'no-speech'
            : e.error === 'network'
              ? 'network'
              : 'other';
    };
    r.onend = () => {
      if (heard.length) resolve(heard);
      else reject(failed ?? 'no-speech');
    };
  });
  try {
    r.start();
  } catch {
    return { result: Promise.reject<string[]>('other' as ListenError), abort: () => {} };
  }
  return { result, abort: () => r.abort() };
}

/** Letters and single spaces, with spellings that sound the same made equal. Punctuation dropped. */
export function normalize(s: string): string {
  let x = s.replace(/[0-9٠-٩]+/g, (d) => {
    const n = Number(d.replace(/[٠-٩]/g, (c) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(c))));
    return n >= 1 && n <= 100 ? numberWord(n) : d;
  });
  x = bare(x)
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/[ؤئ]/g, 'ء');
  return x.replace(/[^ء-ي ]/g, '').replace(/\s+/g, ' ').trim();
}

/** Letters only, no spaces. */
const letters = (s: string) => normalize(s).replace(/ /g, '');

function distance(a: string, b: string): number {
  const row = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    let prev = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = tmp;
    }
  }
  return row[b.length];
}

/** 0–1: how close the heard text is to the target, letters only. */
export function similarity(heard: string, rawTarget: string): number {
  // Digits next to a number word (خَمْسَةٌ ٥) are a visual aid, not something to say.
  const noDigits = rawTarget.replace(/[0-9٠-٩]/g, '');
  const target = /[ء-ي]/.test(noDigits) ? noDigits : rawTarget;
  const a = letters(heard);
  const b = letters(target);
  if (!a || !b) return 0;
  // Exact, or the whole target said as separate word(s) among extra words.
  if (a === b || ` ${normalize(heard)} `.includes(` ${normalize(target)} `)) return 1;
  return 1 - distance(a, b) / Math.max(a.length, b.length);
}

export type Verdict = 'good' | 'close' | 'retry';

/** Picks the alternative closest to the target and grades it. */
export function judge(alternatives: string[], target: string): { verdict: Verdict; heard: string; score: number } {
  let best = { heard: alternatives[0] ?? '', score: 0 };
  for (const h of alternatives) {
    const score = similarity(h, target);
    if (score > best.score) best = { heard: h, score };
  }
  const verdict: Verdict = best.score >= 0.99 ? 'good' : best.score >= 0.6 ? 'close' : 'retry';
  return { verdict, ...best, score: Math.round(best.score * 100) };
}

/** Words and short phrases (1–3 words, no single letters) from lessons the learner has done, or the first lessons. */
export function pronounceWords(p: Progress, rand: () => number, count = 8): Word[] {
  const done = LESSONS.filter((l) => p.lessons[l.id]);
  const lessons = done.length >= 3 ? done : LESSONS.slice(0, 15);
  const seen = new Set<string>();
  const pool = lessons
    .flatMap((l) => l.words)
    .filter((w) => {
      const key = letters(w.ar);
      const words = bare(w.ar).split(' ').length;
      if (w.letter || key.length < 2 || words > 3 || seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  return shuffle(pool, rand).slice(0, count);
}
