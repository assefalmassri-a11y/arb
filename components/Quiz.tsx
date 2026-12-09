'use client';
import { useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { t, type Locale } from '@/lib/i18n';
import { tp } from '@/lib/i18n-practice';
import { rng } from '@/lib/exercises';
import type { ChoiceStep } from '@/lib/quiz';
import { useProgress } from '@/lib/progress';
import ChoiceQuestion from './ChoiceQuestion';
import Stats from './Stats';

/**
 * Runs a round of multiple-choice steps (Practice area and level tests):
 * progress bar, one question at a time, then a score screen.
 * `build` is called again for each new attempt, with a fresh random source.
 */
export default function Quiz({
  locale,
  title,
  build,
  onFinish,
  onAnswer,
  backHref,
  backLabel,
  end,
  doneTitle,
}: {
  locale: Locale;
  title: string;
  build: (rand: () => number) => ChoiceStep[];
  /** Saves the result; returns the points earned. */
  onFinish: (score: number, correct: number) => number;
  onAnswer?: (step: ChoiceStep, correct: boolean) => void;
  backHref: string;
  backLabel: string;
  /** Extra content on the score screen (pass/fail, certificate link). */
  end?: (score: number) => ReactNode;
  /** Heading on the score screen; "Practice complete" by default. */
  doneTitle?: string;
}) {
  const d = t(locale);
  const p = tp(locale);
  const progress = useProgress();
  const [attempt, setAttempt] = useState(0);
  const [steps, setSteps] = useState<ChoiceStep[]>([]);
  const [idx, setIdx] = useState(0);
  const [right, setRight] = useState(0);
  const [result, setResult] = useState<{ score: number; earned: number } | null>(null);

  // Built on the client only so the random order doesn't break hydration.
  useEffect(() => {
    setSteps(build(rng(Date.now())));
    setIdx(0);
    setRight(0);
    setResult(null);
  }, [attempt]);

  if (result) {
    return (
      <div className="lesson done-screen">
        <p className="eyebrow">{title}</p>
        <h1>{doneTitle ?? `${p.practiceDone} 🎉`}</h1>
        <p className="score">
          {d.score}: <strong>{result.score}%</strong>
        </p>
        {end?.(result.score)}
        {result.earned > 0 && (
          <p className="xp-earned">
            +{result.earned} {d.xp}
          </p>
        )}
        <Stats locale={locale} />
        <div className="hero-actions">
          <button className="btn primary" onClick={() => setAttempt((a) => a + 1)}>
            {p.practiceAgain}
          </button>
          <Link className="btn secondary" href={backHref}>
            {backLabel}
          </Link>
        </div>
      </div>
    );
  }

  const step = steps[idx];
  if (!step) return null;
  return (
    <div className="lesson">
      <div className="lesson-top">
        <Link href={backHref} className="close" aria-label={backLabel}>
          ✕
        </Link>
        <div className="bar" role="progressbar" aria-valuemin={0} aria-valuemax={steps.length} aria-valuenow={idx}>
          <span style={{ width: `${(idx / steps.length) * 100}%` }} />
        </div>
        <span className="small muted">
          {idx + 1}/{steps.length}
        </span>
      </div>
      <h1 className="lesson-title">{title}</h1>
      <ChoiceQuestion
        key={`${attempt}-${idx}`}
        step={step}
        locale={locale}
        showLatin={progress?.prefs.showLatin ?? true}
        onDone={(ok) => {
          onAnswer?.(step, ok);
          const r = right + (ok ? 1 : 0);
          setRight(r);
          if (idx + 1 < steps.length) setIdx(idx + 1);
          else {
            const score = Math.round((r / steps.length) * 100);
            setResult({ score, earned: onFinish(score, r) });
          }
        }}
      />
    </div>
  );
}
