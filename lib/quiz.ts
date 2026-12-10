import type { Word } from './lessons';
import { tx, type Locale } from './i18n';
import { tp } from './i18n-practice';
import { shuffle, type Step } from './exercises';
import { topicExamples, exampleAudioId, type Topic, type Opt } from './grammar';
import { numberWord, numberLatin, timeWord, timeLatin, clock, arDigits, CLOCK_MINUTES, type ClockMinute } from './numbers';
import { READING_STEPS, readingAudioId, type ReadStep } from './reading';
import { tr } from './i18n-reading';
import { VERBS, PERSONS, conjugate, verbAudioId, type Verb, type Tense } from './verbs';

/**
 * Builds the multiple-choice steps for the Practice area: grammar topics,
 * number and time drills, and verb drills. Every step is an ordinary
 * 'choice' step, so ChoiceQuestion shows it like any lesson question.
 */

export type ChoiceStep = Extract<Step, { type: 'choice' }>;

const word = (id: string, ar: string, latin = '', en = '', sv = ''): Word => ({ id, ar, latin, en, sv });

function choice(
  prompt: ChoiceStep['prompt'],
  promptText: string | undefined,
  w: Word,
  show: string,
  showArabic: boolean,
  labels: { label: string; arabic: boolean }[],
  rand: () => number,
): ChoiceStep {
  // The right answer is labels[0].
  const choices = shuffle(
    labels.map((l, i) => ({ id: String(i), ...l })),
    rand,
  );
  return { type: 'choice', prompt, promptText, word: w, show, showArabic, choices, answer: '0' };
}

const optLabel = (o: Opt, locale: Locale) => (typeof o === 'string' ? { label: o, arabic: true } : { label: tx(o, locale), arabic: false });

/** n distinct numbers from 1–100 that look like `n` (neighbours, swapped digits). */
function nearNumbers(n: number, count: number, rand: () => number): number[] {
  const swapped = (n % 10) * 10 + Math.floor(n / 10);
  const pool = [n + 1, n - 1, n + 10, n - 10, swapped, n + 2, Math.ceil(rand() * 100)];
  const out: number[] = [];
  for (const x of shuffle(pool, rand).concat(Array.from({ length: 20 }, () => Math.ceil(rand() * 100)))) {
    if (x >= 1 && x <= 100 && x !== n && !out.includes(x)) out.push(x);
    if (out.length === count) break;
  }
  return out;
}

export function numberSteps(locale: Locale, rand: () => number, count = 10): ChoiceStep[] {
  const p = tp(locale);
  const used = new Set<number>();
  const steps: ChoiceStep[] = [];
  while (steps.length < count) {
    const n = Math.ceil(rand() * 100);
    if (used.has(n)) continue;
    used.add(n);
    const w = word(`num-${n}`, numberWord(n), numberLatin(n), String(n), String(n));
    const others = nearNumbers(n, 3, rand);
    if (steps.length % 2 === 0) {
      steps.push(choice('howSay', p.pickNumber, w, `${n} · ${arDigits(n)}`, false, [n, ...others].map((x) => ({ label: numberWord(x), arabic: true })), rand));
    } else {
      steps.push(choice('listenPick', p.hearNumber, w, '', false, [n, ...others].map((x) => ({ label: `${x}`, arabic: false })), rand));
    }
  }
  return steps;
}

export function timeSteps(locale: Locale, rand: () => number, count = 8): ChoiceStep[] {
  const p = tp(locale);
  const pickH = () => Math.ceil(rand() * 12);
  const pickM = () => CLOCK_MINUTES[Math.floor(rand() * CLOCK_MINUTES.length)];
  const steps: ChoiceStep[] = [];
  const seen = new Set<string>();
  while (steps.length < count) {
    const h = pickH();
    const m = pickM();
    const key = clock(h, m);
    if (seen.has(key)) continue;
    seen.add(key);
    // Distractors: same minutes with another hour, and the same hour with other minutes.
    const opts: [number, ClockMinute][] = [[h, m]];
    for (const mm of shuffle(CLOCK_MINUTES.filter((x) => x !== m), rand).slice(0, 2)) opts.push([h, mm]);
    let h2 = pickH();
    while (h2 === h) h2 = pickH();
    opts.push([h2, m]);
    const w = word(`time-${h}-${m}`, timeWord(h, m), timeLatin(h, m), key, key);
    if (steps.length % 2 === 0) {
      steps.push(choice('howSay', p.pickTime, w, `🕒 ${key}`, false, opts.map(([a, b]) => ({ label: timeWord(a, b), arabic: true })), rand));
    } else {
      steps.push(choice('listenPick', p.hearTime, w, '', false, opts.map(([a, b]) => ({ label: clock(a, b), arabic: false })), rand));
    }
  }
  return steps;
}

/** Meaning questions both ways from a topic's examples (days, months). */
function vocabSteps(topic: Topic, locale: Locale, rand: () => number): ChoiceStep[] {
  const exs = topicExamples(topic);
  const gl = locale === 'ar' ? 'en' : locale;
  return shuffle(exs, rand)
    .slice(0, 8)
    .map((e, i) => {
      const others = shuffle(
        exs.filter((x) => x !== e),
        rand,
      ).slice(0, 3);
      const w = word(exampleAudioId(topic.id, exs.indexOf(e)), e.ar, e.latin, e.en, e.sv);
      return i % 2 === 0
        ? choice('whatMeans', undefined, w, e.ar, true, [e, ...others].map((x) => ({ label: tx(x, gl), arabic: false })), rand)
        : choice('howSay', undefined, w, tx(e, gl), false, [e, ...others].map((x) => ({ label: x.ar, arabic: true })), rand);
    });
}

export function topicSteps(topic: Topic, locale: Locale, rand: () => number): ChoiceStep[] {
  const written = topic.exercises.map((x, i) => {
    const show = typeof x.show === 'string' ? x.show : tx(x.show, locale);
    const w = word(`gr-${topic.id}.x${i}`, typeof x.show === 'string' ? x.show : '');
    return choice('howSay', tx(x.prompt, locale), w, show, typeof x.show === 'string', x.options.map((o) => optLabel(o, locale)), rand);
  });
  const extra =
    topic.drill === 'numbers' ? numberSteps(locale, rand) : topic.drill === 'time' ? timeSteps(locale, rand) : topic.drill === 'vocab' ? vocabSteps(topic, locale, rand) : [];
  return shuffle(written, rand).concat(extra);
}

/**
 * Verb drill: a person and a tense, pick the right form. Distractors are other
 * persons in the same tense and the same person in the other tense.
 */
export function verbSteps(verbs: Verb[], locale: Locale, rand: () => number, count = 10): ChoiceStep[] {
  const p = tp(locale);
  const steps: ChoiceStep[] = [];
  const seen = new Set<string>();
  while (steps.length < count) {
    const verb = verbs[Math.floor(rand() * verbs.length)];
    const tense: Tense = rand() < 0.5 ? 'past' : 'present';
    const person = PERSONS[Math.floor(rand() * PERSONS.length)];
    const key = `${verb.id}.${tense}.${person.id}`;
    if (seen.has(key) && seen.size < verbs.length * 16) continue;
    seen.add(key);
    const right = conjugate(verb, tense, person.id);
    const other: Tense = tense === 'past' ? 'present' : 'past';
    const pool = shuffle(
      PERSONS.filter((x) => x.id !== person.id).map((x) => conjugate(verb, tense, x.id).ar),
      rand,
    );
    const labels = [right.ar, conjugate(verb, other, person.id).ar];
    for (const f of pool) if (labels.length < 4 && !labels.includes(f)) labels.push(f);
    const head = conjugate(verb, tense === 'past' ? 'past' : 'present', 'he').ar;
    const w = word(verbAudioId(verb.id, tense, person.id), right.ar, right.latin);
    steps.push(
      choice(
        'howSay',
        `${p.pickForm} · ${tense === 'past' ? p.past : p.present}`,
        w,
        `${person.ar} … (${head})`,
        true,
        labels.map((label) => ({ label, arabic: true })),
        rand,
      ),
    );
  }
  return steps;
}


/**
 * Check for a "Learn to read" step: see the Arabic and pick how it is read
 * (distractors from this step and the one before, so a long ā is tested
 * against a short a), then hear it and pick the Arabic (this step only, since
 * the two steps can share a recording).
 */
export function readingQuizSteps(step: ReadStep, locale: Locale, rand: () => number, count = 10): ChoiceStep[] {
  const prev = READING_STEPS[READING_STEPS.findIndex((s) => s.id === step.id) - 1];
  const latinPool = step.items.concat(prev?.items ?? []).map((x) => x.latin);
  const items = step.items.map((x, i) => ({ x, id: readingAudioId(step, i) }));
  const gl = locale === 'ar' ? 'en' : locale;
  return shuffle(items, rand)
    .slice(0, count)
    .map(({ x, id }, i) => {
      const w = word(id, x.spoken ?? x.ar, x.latin);
      const pick = (pool: string[], right: string) => [right, ...shuffle([...new Set(pool)].filter((y) => y !== right), rand).slice(0, 3)];
      const arabic = (label: string) => ({ label, arabic: true });
      // Speaking steps also ask for the sentence from its meaning, as in a conversation.
      if (step.speak && x.meaning && i % 3 === 2) {
        const right = x.ar;
        return choice('howSay', undefined, w, tx(x.meaning, gl), false, pick(step.items.map((y) => y.ar), right).map(arabic), rand);
      }
      return i % 2 === 0
        ? choice('howSay', tr(locale).howRead, w, x.ar, true, pick(latinPool, x.latin).map((label) => ({ label, arabic: false })), rand)
        : choice('listenPick', undefined, w, '', false, pick(step.items.map((y) => y.ar), x.ar).map(arabic), rand);
    });
}
